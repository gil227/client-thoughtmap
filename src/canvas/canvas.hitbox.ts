import type { TNode, TNodeList } from "@src/interface/interface.api.ts";
import { NODE } from "@src/constant/constant.ts";
import type { TEditMode } from "@src/interface/interface.ts";

/*
 * 마우스 클릭 시 해당 노드가 어떤노드 인지 확인
 * @param nodes 해당 캔버스의 노드들
 * @param mouseX 클릭한 마우스 x 값 (대시보드 기준)
 * @param mouseY 클릭한 마우스 y 값 (대시보드 기준)
 * @return 선택요소 or null
 * */
export const canvasHitbox = (
  nodes: TNode[],
  mouseX: number,
  mouseY: number,
) => {
  for (let i = nodes.length - 1; i >= 0; i--) {
    const node = nodes[i];
    const isPositionX =
      node.positionX <= mouseX && mouseX <= node.positionX + node.width;
    const isPositionY =
      node.positionY <= mouseY && mouseY <= node.positionY + node.height;
    if (isPositionX && isPositionY) return node;
  }
  return null;
};

export const canvasHitboxText = (node: TNode, mouseY: number): TEditMode => {
  const isTitle =
    node.positionY + NODE.PADDING <= mouseY &&
    mouseY <= node.positionY + NODE.PADDING + NODE.FONT_LINE_HEIGHT;

  return isTitle ? { mode: "title" } : { mode: "body" };
};

export const canvasHitboxList = (
  node: TNode,
  mouseX: number,
  mouseY: number,
): TEditMode => {
  const bodyStartY =
    node.positionY +
    NODE.PADDING +
    NODE.FONT_LINE_HEIGHT +
    NODE.FONT_TITLE_TEXT_SPACING;

  if (mouseY < bodyStartY) return { mode: "title" };

  const listIndex = Math.floor((mouseY - bodyStartY) / NODE.FONT_LINE_HEIGHT);
  const splitX =
    node.positionX + NODE.PADDING + (node.width - NODE.PADDING * 2) / 2;

  return { mode: mouseX < splitX ? "label" : "value", index: listIndex };
};

export const canvasHitboxImage = (node: TNode, mouseY: number): TEditMode => {
  const isTitle =
    node.positionY + NODE.PADDING <= mouseY &&
    mouseY <= node.positionY + NODE.PADDING + NODE.FONT_LINE_HEIGHT;

  return isTitle ? { mode: "title" } : { mode: "image" };
};

export const canvasHitboxListBtn = (
  node: TNodeList,
  mouseX: number,
  mouseY: number,
) => {
  const minX = node.positionX;
  const maxX = node.positionX + node.width + 10;
  const minY =
    node.positionY + node.height - NODE.PADDING - NODE.FONT_LINE_HEIGHT;
  const maxY = node.positionY + node.height;
  return mouseX >= minX && maxX >= mouseX && mouseY >= minY && maxY >= mouseY
    ? node.id
    : null;
};
