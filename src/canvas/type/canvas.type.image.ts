import type { TNodeImage } from "@src/interface/interface.api.ts";
import type { ITextStartXY } from "@src/interface/interface.ts";
import { NODE } from "@src/constant/constant.ts";
import {
  utilNodeDrawImage,
  utilNodeIcon,
  utilNodeImageLoad,
} from "@src/util/util.node.ts";

export const canvasTypeImage = (
  ctx: CanvasRenderingContext2D,
  node: TNodeImage,
  { minX, minY }: ITextStartXY,
) => {
  const bodyStartY =
    minY + NODE.FONT_LINE_HEIGHT + NODE.FONT_TITLE_TEXT_SPACING;
  const img = utilNodeImageLoad(node.content.url);
  const imgWidth = node.width - NODE.PADDING * 2;
  const imgHeight =
    node.height -
    NODE.FONT_LINE_HEIGHT * 1.5 -
    NODE.FONT_TITLE_TEXT_SPACING -
    NODE.PADDING * 2;

  //제목
  ctx.fillText(node.content.title, minX, minY);

  //아이콘
  utilNodeIcon(ctx, node);

  ctx.fillStyle = "#000";

  if (!node.content.url) {
    ctx.fillStyle = NODE.LINE_COLOR;
    ctx.beginPath();
    ctx.roundRect(minX, bodyStartY, imgWidth, imgHeight, NODE.ROUND);
    ctx.fill();

    ctx.save();
    ctx.textAlign = "center";
    ctx.fillStyle = NODE.FONT_COLOR_TEXT;
    ctx.font = `${NODE.FONT_TEXT} ${NODE.FONT_FAMILY}`;
    ctx.fillText(
      "더블클릭해서 이미지 추가",
      minX + imgWidth / 2,
      bodyStartY + imgHeight / 2,
    );
    ctx.restore();
    return;
  }

  //본문
  if (img?.status === "loading") {
    ctx.beginPath();
    ctx.roundRect(minX, bodyStartY, imgWidth, imgHeight, NODE.ROUND);
    ctx.fill();
  } else {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(minX, bodyStartY, imgWidth, imgHeight, NODE.ROUND);
    ctx.clip();
    utilNodeDrawImage({
      ctx,
      imgEl: img,
      dx: minX,
      dy: bodyStartY,
      dw: imgWidth,
      dh: imgHeight,
    });
    ctx.restore();
  }
};
