import styled from "@emotion/styled";
import { NODE } from "@src/constant/constant.ts";
import { useEffect, useRef } from "react";
import type { IHooksNode, TNode } from "@src/interface/interface.api.ts";
import { useSetAtom } from "jotai";
import { storeEditMode, storeNodes } from "@src/store/store.nodes.ts";

interface IProps {
  nodeObj: TNode;
  patchFn: IHooksNode["onPatch"];
}

const TextFiled = {
  input: styled.input<{ width: number }>(({ width }) => ({
    position: "absolute",
    backgroundColor: NODE.LINE_COLOR,
    width: `${width - NODE.PADDING * 2}px`,
    height: `${NODE.FONT_LINE_HEIGHT}px`,
    top: `${NODE.PADDING}px`,
    left: `${NODE.PADDING}px`,
    font: `${NODE.FONT_TITLE}/${NODE.FONT_LINE_HEIGHT}px ${NODE.FONT_FAMILY}`,
    letterSpacing: NODE.FONT_LETTER_SPACING,
    color: NODE.FONT_COLOR_TITLE,
    border: "none",
    outline: "none",
    pointerEvents: "auto",
  })),
};

function NodeEditorTitle({ patchFn, nodeObj }: IProps) {
  const textTitleEl = useRef<HTMLInputElement | null>(null);
  const originValue = useRef(nodeObj.content.title ?? "");
  const currentValue = nodeObj.content.title ?? "";
  const correctionFlag = useRef(false);
  const setEditMode = useSetAtom(storeEditMode);
  const setNodes = useSetAtom(storeNodes);

  const onCorrection = (el: HTMLTextAreaElement | HTMLInputElement | null) => {
    if (!el) return;
    if (correctionFlag.current) return;
    correctionFlag.current = true;

    if (originValue.current === el.value) return;

    const content = { title: el.value };

    setNodes((prev) =>
      prev.map((n) => (n.id === nodeObj.id ? { ...n, ...content } : n)),
    );

    patchFn({
      id: nodeObj.id,
      canvasId: nodeObj.canvasId,
      changes: { ...nodeObj.content, content },
    });
  };

  useEffect(
    () => () => {
      correctionFlag.current = false;
    },
    [],
  );

  return (
    <TextFiled.input
      ref={textTitleEl}
      width={nodeObj.width}
      defaultValue={currentValue}
      onBlur={(e) => {
        onCorrection(e.currentTarget);
        setEditMode(null);
      }}
    />
  );
}

export default NodeEditorTitle;
