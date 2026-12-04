import styled from "@emotion/styled";
import { NODE } from "@src/constant/constant.ts";
import type { IHooksNode, TNodeList } from "@src/interface/interface.api.ts";

const Btn = {
  add: styled.button({
    position: "absolute",
    right: 0,
    backgroundColor: "#ccc",
    width: `${NODE.ADD_BUTTON_SIZE}px`,
    height: `${NODE.ADD_BUTTON_SIZE}px`,
    transform: "translateX(100%)",
  }),
};

interface IProps {
  nodeObj: TNodeList;
  patchFn: IHooksNode["onPatch"];
}

function NodeUnitListAddBtn({ nodeObj, patchFn }: IProps) {
  return <Btn.add />;
}

export default NodeUnitListAddBtn;
