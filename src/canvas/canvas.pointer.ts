import { type Store } from "jotai";
import { storeViewport, storeViewportSize } from "@src/store/store.viewport.ts";
import {
  canvasClamp,
  canvasViewportToDashboard,
} from "@src/canvas/canvas.transform.ts";
import {
  canvasHitbox,
  canvasHitboxImage,
  canvasHitboxList,
  canvasHitboxListBtn,
  canvasHitboxText,
} from "@src/canvas/canvas.hitbox.ts";
import {
  storeEditMode,
  storeNodeListHover,
  storeNodes,
  storeSelectNode,
} from "@src/store/store.nodes.ts";
import { canvasDrawDispatch } from "@src/canvas/canvas.draw.ts";
import { utilNode, utilNodeMathRound } from "@src/util/util.node.ts";
import type { INodePatch, TNodeMake } from "@src/interface/interface.api.ts";
import {
  storeKeyboardCursor,
  storeToolbarCursor,
} from "@src/store/store.cursor.ts";
import { utilIsTextField } from "@src/util/util.is.text.field.ts";

interface IPointerCallback {
  onPatchHandler: ({ id, canvasId, changes }: INodePatch) => void;
  onMakeHandler: (x: number, y: number, type: TNodeMake["type"]) => void;
}

export const canvasPointer = (
  canvas: HTMLCanvasElement,
  store: Store,
  { onPatchHandler, onMakeHandler }: IPointerCallback,
) => {
  let isPanning = false;
  let isDrag = false;
  let lastX = 0;
  let lastY = 0;
  let onPress = false;
  let nodeDragStart: { id: string; x: number; y: number } | null = null;

  const onSpacebarsDown = (e: KeyboardEvent) => {
    if (utilIsTextField(e)) return;
    if (e.code === "Space") {
      e.preventDefault();
      onPress = true;
      if (!e.repeat) store.set(storeKeyboardCursor, "space");
    }
  };
  const onSpacebarsUp = (e: KeyboardEvent) => {
    if (utilIsTextField(e)) return;
    if (e.code === "Space") {
      e.preventDefault();
      onPress = false;
      if (!isPanning) store.set(storeKeyboardCursor, "default");
    }
  };

  const onPointerDown = (e: PointerEvent) => {
    const storeViewportState = store.get(storeViewport);
    const toolbarState = store.get(storeToolbarCursor);
    lastX = e.clientX;
    lastY = e.clientY;

    canvas.setPointerCapture(e.pointerId);

    store.set(storeEditMode, null);

    if (!onPress && toolbarState === "select") {
      const storeNodeState = store.get(storeNodes);
      const { x: mouseX, y: mouseY } = canvasViewportToDashboard(
        storeViewportState,
        { x: e.offsetX, y: e.offsetY },
      );
      const selectedNode = canvasHitbox(storeNodeState, mouseX, mouseY);
      //노드 선택
      if (selectedNode) {
        isDrag = true;
        nodeDragStart = {
          id: selectedNode.id,
          x: selectedNode.positionX,
          y: selectedNode.positionY,
        };
      }
      store.set(storeSelectNode, selectedNode?.id ?? null);
      return;
    }

    if (!onPress && toolbarState !== "select") {
      const { x: mouseX, y: mouseY } = canvasViewportToDashboard(
        storeViewportState,
        { x: e.offsetX, y: e.offsetY },
      );
      onMakeHandler(mouseX, mouseY, toolbarState);
      return;
    }

    //패닝 상태 및 마지막 위치 저장
    isPanning = true;
    if (onPress) store.set(storeKeyboardCursor, "panning");
  };
  const onPointerMove = (e: PointerEvent) => {
    if (
      !isPanning &&
      !isDrag &&
      !onPress &&
      store.get(storeToolbarCursor) === "select"
    ) {
      const nodes = store.get(storeNodes);
      const prevListId = store.get(storeNodeListHover);
      const { x, y } = canvasViewportToDashboard(store.get(storeViewport), {
        x: e.offsetX,
        y: e.offsetY,
      });
      const prev = nodes.find((n) => n.id === prevListId);
      if (prev?.type === "list" && canvasHitboxListBtn(prev, x, y)) return;
      const node = canvasHitbox(nodes, x, y);
      const hitListNodeId =
        node?.type === "list" ? canvasHitboxListBtn(node, x, y) : null;
      if (prevListId !== hitListNodeId)
        store.set(storeNodeListHover, hitListNodeId);
      return;
    }

    if (!isPanning && !isDrag) return;

    const selectNode = store.get(storeSelectNode);
    const viewportSize = store.get(storeViewportSize);
    const storeViewportState = store.get(storeViewport);
    const distanceX = (e.clientX - lastX) / storeViewportState.scale;
    const distanceY = (e.clientY - lastY) / storeViewportState.scale;
    lastX = e.clientX;
    lastY = e.clientY;

    if (selectNode && isDrag) {
      canvasDrawDispatch(store, selectNode, distanceX, distanceY);
      return;
    }

    //뷰포트 이동
    store.set(
      storeViewport,
      canvasClamp(
        {
          ...storeViewportState,
          x: storeViewportState.x - distanceX,
          y: storeViewportState.y - distanceY,
        },
        viewportSize.width,
        viewportSize.height,
      ),
    );
  };
  const onPointerUp = (e: PointerEvent) => {
    const currentDragStartTiming = nodeDragStart;
    const selectNode = utilNode(store);
    nodeDragStart = null;

    isPanning = false;
    isDrag = false;
    canvas.releasePointerCapture(e.pointerId);
    if (onPress) {
      store.set(storeKeyboardCursor, "space");
    } else {
      store.set(storeKeyboardCursor, "default");
    }
    if (
      !currentDragStartTiming ||
      !selectNode ||
      selectNode.id !== currentDragStartTiming.id
    )
      return;

    const dragStartX = utilNodeMathRound(currentDragStartTiming.x);
    const dragStartY = utilNodeMathRound(currentDragStartTiming.y);
    const nodeX = utilNodeMathRound(selectNode.positionX);
    const nodeY = utilNodeMathRound(selectNode.positionY);
    if (dragStartX !== nodeX || dragStartY !== nodeY) {
      onPatchHandler({
        id: selectNode.id,
        canvasId: selectNode.canvasId,
        changes: { positionX: nodeX, positionY: nodeY },
      });
    }
  };

  const onDbClick = (e: MouseEvent) => {
    //1. 툴바가 선택이 아닐때
    if (store.get(storeToolbarCursor) !== "select") return;

    //2. 선택된 노드가 없을때
    const selectNode = store.get(storeSelectNode);
    if (!selectNode) return;

    //3. 더블클릭한곳에 노드가 없을때
    const viewport = store.get(storeViewport);
    const nodeList = store.get(storeNodes);
    const { x, y } = canvasViewportToDashboard(viewport, {
      x: e.offsetX,
      y: e.offsetY,
    });
    const nodeHit = canvasHitbox(nodeList, x, y);
    if (!nodeHit) return;

    if (nodeHit.type === "text") {
      store.set(storeEditMode, canvasHitboxText(nodeHit, y));
    }

    if (nodeHit.type === "list") {
      store.set(storeEditMode, canvasHitboxList(nodeHit, x, y));
    }

    if (nodeHit.type === "image") {
      store.set(storeEditMode, canvasHitboxImage(nodeHit, y));
    }
  };

  //클릭 드래그
  canvas.addEventListener("pointerdown", onPointerDown);
  canvas.addEventListener("pointermove", onPointerMove);
  canvas.addEventListener("pointerup", onPointerUp);

  //더블클릭
  canvas.addEventListener("dblclick", onDbClick);

  //스페이스바
  window.addEventListener("keydown", onSpacebarsDown);
  window.addEventListener("keyup", onSpacebarsUp);

  return () => {
    canvas.removeEventListener("pointerdown", onPointerDown);
    canvas.removeEventListener("pointermove", onPointerMove);
    canvas.removeEventListener("pointerup", onPointerUp);
    canvas.removeEventListener("dblclick", onDbClick);
    window.removeEventListener("keydown", onSpacebarsDown);
    window.removeEventListener("keyup", onSpacebarsUp);
  };
};
