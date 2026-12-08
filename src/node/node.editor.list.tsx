import type { IHooksNode, TNodeList } from "@src/interface/interface.api.ts";
import NodeUnitListTextFiled from "@src/node/unit/node.unit.list.text-filed.tsx";
import NodeUnitListAddBtn from "@src/node/unit/node.unit.list.add-btn.tsx";
import { useAtomValue } from "jotai";
import { storeEditMode, storeNodeListHover } from "@src/store/store.nodes.ts";

interface IProps {
  nodeObj: TNodeList;
  patchFn: IHooksNode["onPatch"];
}

function NodeEditorList({ patchFn, nodeObj }: IProps) {
  const hoverId = useAtomValue(storeNodeListHover);
  const editMode = useAtomValue(storeEditMode);
  const isEditMode =
    editMode?.mode === "label" || editMode?.mode === "value" ? editMode : null;

  return (
    <>
      {isEditMode && (
        <NodeUnitListTextFiled
          nodeObj={nodeObj}
          patchFn={patchFn}
          key={`${isEditMode.mode}-${isEditMode.index}`}
        />
      )}
      {hoverId === nodeObj.id && (
        <NodeUnitListAddBtn nodeObj={nodeObj} patchFn={patchFn} />
      )}
    </>
  );
}

export default NodeEditorList;
