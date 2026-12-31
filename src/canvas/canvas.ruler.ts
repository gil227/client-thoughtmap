import { canvasDashboardToViewport } from "@src/canvas/canvas.transform.ts";
import { DASHBOARD, NODE } from "@src/constant/constant.ts";
import type {
  ICanvasViewport,
  TDashboardTargetPosition,
} from "@src/interface/interface.ts";

interface IProps {
  ctx: CanvasRenderingContext2D;
  dpr: number;
  viewport: ICanvasViewport;
  dashboard: TDashboardTargetPosition;
}

export const canvasRuler = ({ ctx, dpr, viewport, dashboard }: IProps) => {
  const fromX = Math.max(
    DASHBOARD.MIN,
    Math.floor(viewport.x / DASHBOARD.GRID) * DASHBOARD.GRID,
  );
  const fromY = Math.max(
    DASHBOARD.MIN,
    Math.floor(viewport.y / DASHBOARD.GRID) * DASHBOARD.GRID,
  );
  const endX = Math.min(DASHBOARD.MAX, dashboard.x);
  const endY = Math.min(DASHBOARD.MAX, dashboard.y);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  //격자 배경
  ctx.fillStyle = "#141418";
  ctx.fillRect(0, 0, ctx.canvas.width / dpr, DASHBOARD.RULER_BG_HEIGHT);
  ctx.fillRect(0, 0, DASHBOARD.RULER_BG_HEIGHT, ctx.canvas.height / dpr);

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
  for (let i = fromX; i < endX; i += DASHBOARD.GRID) {
    const { x } = canvasDashboardToViewport(viewport, { x: i, y: 0 });
    if (x <= DASHBOARD.RULER_BG_HEIGHT) continue;
    if (i % 100 === 0) {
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
  for (let i = fromY; i < endY; i += DASHBOARD.GRID) {
    const { y } = canvasDashboardToViewport(viewport, { x: 0, y: i });
    if (y <= DASHBOARD.RULER_BG_HEIGHT) continue;
    if (i % 100 === 0) {
      ctx.textBaseline = "top";
      ctx.font = `${NODE.FONT_TEXT} ${NODE.FONT_FAMILY}`;
      ctx.fillStyle = "#8E8E98";
      ctx.fillText(`${i}`, DASHBOARD.RULER_BG_HEIGHT * 0.1, y + 3);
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
