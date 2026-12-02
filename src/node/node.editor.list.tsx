import type { IHooksNode, TNodeList } from "@src/interface/interface.api.ts";
import styled from "@emotion/styled";

interface IProps {
  nodeObj: TNodeList;
  patchFn: IHooksNode["onPatch"];
}

const TextField = {
  Label: styled.input({}),
  Value: styled.input({}),
};

function NodeEditorList({ patchFn, nodeObj }: IProps) {
  return (
    <>
      {nodeObj.content.items.map((item, i) => {
        return <></>;
      })}
    </>
  );
}

export default NodeEditorList;
