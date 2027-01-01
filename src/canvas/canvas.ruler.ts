import { canvasDashboardToViewport } from "@src/canvas/canvas.transform.ts";
import { DASHBOARD, NODE } from "@src/constant/constant.ts";
import type {
  ICanvasViewport,
  TDashboardTargetPosition,
} from "@src/interface/interface.ts";
import type { TNode } from "@src/interface/interface.api.ts";

interface IProps {
  ctx: CanvasRenderingContext2D;
  dpr: number;
  viewport: ICanvasViewport;
  dashboard: TDashboardTargetPosition;
  selectNode?: TNode;
}

export const canvasRuler = ({
  ctx,
  dpr,
  viewport,
  dashboard,
  selectNode,
}: IProps) => {
  console.log(viewport.scale);
  const scaleByNumber =
    viewport.scale < 0.4 ? (viewport.scale < 0.2 ? 400 : 200) : 100;
  const scaleByGrid =
    viewport.scale < 0.4
      ? viewport.scale < 0.2
        ? DASHBOARD.GRID * 4
        : DASHBOARD.GRID * 2
      : DASHBOARD.GRID;
  const fromX = Math.max(
    DASHBOARD.MIN,
    Math.floor(viewport.x / scaleByGrid) * scaleByGrid,
  );
  const fromY = Math.max(
    DASHBOARD.MIN,
    Math.floor(viewport.y / scaleByGrid) * scaleByGrid,
  );
  const endX = Math.min(DASHBOARD.MAX, dashboard.x);
  const endY = Math.min(DASHBOARD.MAX, dashboard.y);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  //격자 배경
  ctx.fillStyle = "#141418";
  ctx.fillRect(0, 0, ctx.canvas.width / dpr, DASHBOARD.RULER_BG_HEIGHT);
  ctx.fillRect(0, 0, DASHBOARD.RULER_BG_HEIGHT, ctx.canvas.height / dpr);
  ctx.beginPath();

  //선택노드 좌표 하이라이트
  if (selectNode) {
    const { x, y } = canvasDashboardToViewport(viewport, {
      x: selectNode.positionX,
      y: selectNode.positionY,
    });
    ctx.fillStyle = "rgba(160, 123, 255, 0.3)";
    ctx.fillRect(
      x,
      0,
      selectNode.width * viewport.scale,
      DASHBOARD.RULER_BG_HEIGHT,
    );
    ctx.fillRect(
      0,
      y,
      DASHBOARD.RULER_BG_HEIGHT,
      selectNode.height * viewport.scale,
    );
  }

  //격자 배경 테두리
  ctx.beginPath();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = "#2A2A32";
  ctx.moveTo(0, DASHBOARD.RULER_BG_HEIGHT);
  ctx.lineTo(ctx.canvas.width / dpr, DASHBOARD.RULER_BG_HEIGHT);
  ctx.moveTo(DASHBOARD.RULER_BG_HEIGHT, 0);
  ctx.lineTo(DASHBOARD.RULER_BG_HEIGHT, ctx.canvas.height / dpr);
  ctx.stroke();

  //격자 선
  ctx.beginPath();
  ctx.lineWidth = 2;

  //격자 선 X
  ctx.textAlign = "left";
  for (let i = fromX; i < endX; i += scaleByGrid) {
    const { x } = canvasDashboardToViewport(viewport, { x: i, y: 0 });
    if (x <= DASHBOARD.RULER_BG_HEIGHT) continue;
    if (i % scaleByNumber === 0) {
      ctx.textBaseline = "middle";
      ctx.font = `${NODE.FONT_TEXT} ${NODE.FONT_FAMILY}`;
      ctx.fillStyle = "#8E8E98";
      ctx.fillText(`${i}`, x, DASHBOARD.RULER_BG_HEIGHT * 0.4);
      ctx.strokeStyle = "#3D3D42";
      ctx.moveTo(x, DASHBOARD.RULER_BG_HEIGHT);
      ctx.lineTo(x, DASHBOARD.RULER_BG_HEIGHT * DASHBOARD.RULER_LONG_HEIGHT);
    } else {
      ctx.strokeStyle = "#2A2A32";
      ctx.moveTo(x, DASHBOARD.RULER_BG_HEIGHT);
      ctx.lineTo(
        x,
        DASHBOARD.RULER_BG_HEIGHT * DASHBOARD.RULER_LONG_HEIGHT * 1.3,
      );
    }
  }

  //격자 선 Y
  for (let i = fromY; i < endY; i += scaleByGrid) {
    const { y } = canvasDashboardToViewport(viewport, { x: 0, y: i });
    if (y <= DASHBOARD.RULER_BG_HEIGHT) continue;
    if (i % scaleByNumber === 0) {
      ctx.textBaseline = "top";
      ctx.font = `${NODE.FONT_TEXT} ${NODE.FONT_FAMILY}`;
      ctx.fillStyle = "#8E8E98";
      ctx.fillText(`${i}`, DASHBOARD.RULER_BG_HEIGHT * 0.1, y);
      ctx.strokeStyle = "#3D3D42";
      ctx.moveTo(DASHBOARD.RULER_BG_HEIGHT, y);
      ctx.lineTo(DASHBOARD.RULER_BG_HEIGHT * DASHBOARD.RULER_LONG_HEIGHT, y);
    } else {
      ctx.strokeStyle = "#2A2A32";
      ctx.moveTo(DASHBOARD.RULER_BG_HEIGHT, y);
      ctx.lineTo(
        DASHBOARD.RULER_BG_HEIGHT * DASHBOARD.RULER_LONG_HEIGHT * 1.3,
        y,
      );
    }
  }
  ctx.stroke();
};
