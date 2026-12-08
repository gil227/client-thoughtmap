import NodeEditorText from "@src/node/node.editor.text.tsx";
import { useAtomValue } from "jotai";
import {
  storeEditMode,
  storeNodeListHover,
  storeNodes,
  storeSelectNode,
} from "@src/store/store.nodes.ts";
import type { IHooksNode } from "@src/interface/interface.api.ts";
import styled from "@emotion/styled";
import NodeEditorList from "@src/node/node.editor.list.tsx";
import { storeViewport } from "@src/store/store.viewport.ts";
import { canvasDashboardToViewport } from "@src/canvas/canvas.transform.ts";
import NodeEditorTitle from "@src/node/node.editor.title.tsx";
import NodeEditorImage from "@src/node/node.editor.image.tsx";

interface IProps {
  patchFn: IHooksNode["onPatch"];
  uploadImgFn: IHooksNode["onUploadImage"];
}

interface INodeWrapperCSS {
  x: number;
  y: number;
  width: number;
  height: number;
}

const Wrapper = {
  cover: styled.div({
    position: "absolute",
    display: "block",
    left: 0,
    top: 0,
    overflow: "hidden",
    width: "100%",
    height: "100%",
    pointerEvents: "none",
  }),
  node: styled.div<{ styleInfo: INodeWrapperCSS; scale: number }>(
    ({ styleInfo, scale }) => ({
      position: "absolute",
      left: `${styleInfo.x}px`,
      top: `${styleInfo.y}px`,
      width: `${styleInfo.width}px`,
      height: `${styleInfo.height}px`,
      transform: `scale(${scale})`,
      transformOrigin: "0 0",
    }),
  ),
};

function NodeEditor({ patchFn, uploadImgFn }: IProps) {
  const selectNodeId = useAtomValue(storeSelectNode);
  const nodes = useAtomValue(storeNodes);
  const editMode = useAtomValue(storeEditMode);
  const viewport = useAtomValue(storeViewport);
  const hoverId = useAtomValue(storeNodeListHover);
  const targetEl = editMode ? selectNodeId : hoverId;
  const nodeInfo = nodes.find((node) => node.id === targetEl);

  if (!nodeInfo) return null;

  const { x, y } = canvasDashboardToViewport(viewport, {
    x: nodeInfo.positionX,
    y: nodeInfo.positionY,
  });

  const wrapperNodeStyle = {
    width: nodeInfo.width,
    height: nodeInfo.height,
    x,
    y,
  };

  return (
    <Wrapper.cover>
      <Wrapper.node styleInfo={wrapperNodeStyle} scale={viewport.scale}>
        {editMode?.mode === "title" && (
          <NodeEditorTitle nodeObj={nodeInfo} patchFn={patchFn} />
        )}
        {nodeInfo.type === "text" && editMode?.mode === "body" && (
          <NodeEditorText patchFn={patchFn} nodeObj={nodeInfo} />
        )}
        {nodeInfo.type === "list" && editMode?.mode !== "title" && (
          <NodeEditorList patchFn={patchFn} nodeObj={nodeInfo} />
        )}
        {nodeInfo.type === "image" && editMode?.mode !== "title" && (
          <NodeEditorImage nodeObj={nodeInfo} uploadFn={uploadImgFn} />
        )}
      </Wrapper.node>
    </Wrapper.cover>
  );
}

export default NodeEditor;
