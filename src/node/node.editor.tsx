import NodeEditorText from "@src/node/node.editor.text.tsx";
import { useAtomValue } from "jotai";
import {
  storeEditMode,
  storeNodes,
  storeSelectNode,
} from "@src/store/store.nodes.ts";
import type { IHooksNode } from "@src/interface/interface.api.ts";

interface IProps {
  patchFn: IHooksNode["onPatch"];
}

function NodeEditor({ patchFn }: IProps) {
  const selectNodeId = useAtomValue(storeSelectNode);
  const isEdit = useAtomValue(storeEditMode);
  const nodes = useAtomValue(storeNodes);
  const nodeInfo = nodes.find((node) => node.id === selectNodeId);

  if (!selectNodeId || !isEdit || !nodeInfo) return null;
  if (nodeInfo.type === "text") {
    return <NodeEditorText patchFn={patchFn} nodeObj={nodeInfo} />;
  }
  return <></>;
}

export default NodeEditor;
