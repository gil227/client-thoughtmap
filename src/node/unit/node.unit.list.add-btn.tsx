import styled from "@emotion/styled";
import { NODE } from "@src/constant/constant.ts";
import type { IHooksNode, TNodeList } from "@src/interface/interface.api.ts";
import { IconListAddItem } from "@src/icon/icon.toolbar.tsx";
import { utilNodeCalcHeight } from "@src/util/util.node.ts";
import { useSetAtom } from "jotai";
import {
  storeEditMode,
  storeNodes,
  storeSelectNode,
} from "@src/store/store.nodes.ts";

const Btn = {
  add: styled.button({
    position: "absolute",
    right: 0,
    bottom: 0,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: NODE.BASE_BG,
    width: `${NODE.ADD_BUTTON_SIZE}px`,
    height: `${NODE.ADD_BUTTON_SIZE}px`,
    transform: "translateX(calc(100% + 5px))",
    pointerEvents: "auto",
    borderRadius: `3px`,
    border: `1px solid ${NODE.BASE_BORDER_COLOR}`,
    svg: {
      marginTop: "1px",
    },
  }),
};

interface IProps {
  nodeObj: TNodeList;
  patchFn: IHooksNode["onPatch"];
}

function NodeUnitListAddBtn({ nodeObj, patchFn }: IProps) {
  const setNodes = useSetAtom(storeNodes);
  const setSelectNode = useSetAtom(storeSelectNode);
  const setEditMode = useSetAtom(storeEditMode);
  const onClickAdd = () => {
    const items = [...nodeObj.content.items, { label: "" }];
    const addContent = { ...nodeObj, content: { ...nodeObj.content, items } };
    const refreshHeight = utilNodeCalcHeight(addContent);

    setNodes((prev) =>
      prev.map((n) => {
        return n.id === nodeObj.id
          ? { ...addContent, height: refreshHeight }
          : n;
      }),
    );
    patchFn({
      id: nodeObj.id,
      canvasId: nodeObj.canvasId,
      changes: { content: addContent.content },
    });

    setSelectNode(nodeObj.id);
    setEditMode({ mode: "label", index: items.length - 1 });
  };
  return (
    <Btn.add onClick={onClickAdd}>
      <IconListAddItem width={16} height={16} />
    </Btn.add>
  );
}

export default NodeUnitListAddBtn;
