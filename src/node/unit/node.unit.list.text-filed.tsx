import { useEffect, useRef } from "react";
import { useAtomValue, useSetAtom } from "jotai";
import { storeEditMode, storeNodes } from "@src/store/store.nodes.ts";
import type { IHooksNode, TNodeList } from "@src/interface/interface.api.ts";
import styled from "@emotion/styled";
import { NODE } from "@src/constant/constant.ts";

interface IProps {
  nodeObj: TNodeList;
  patchFn: IHooksNode["onPatch"];
}

const TextField = {
  Input: styled.input<{
    index: number;
    width: number;
    mode: "label" | "value";
  }>(({ index, width, mode }) => ({
    position: "absolute",
    width: `${width - NODE.PADDING * 2}px`,
    left: `${NODE.PADDING}px`,
    outline: "none",
    background: NODE.LINE_COLOR,
    pointerEvents: "auto",
    border: `none`,
    color: NODE.FONT_COLOR_TITLE,
    textAlign: mode === "label" ? "left" : "right",
    letterSpacing: NODE.FONT_LETTER_SPACING,
    font: `${NODE.FONT_TEXT}/${NODE.FONT_LINE_HEIGHT}px ${NODE.FONT_FAMILY}`,
    top: `${NODE.PADDING + NODE.FONT_LINE_HEIGHT + NODE.FONT_TITLE_TEXT_SPACING + NODE.FONT_LINE_HEIGHT * index}px`,
  })),
};

function NodeUnitListTextFiled({ patchFn, nodeObj }: IProps) {
  const correctFlag = useRef<boolean>(false);
  const inputEl = useRef<HTMLInputElement | null>(null);
  const editMode = useAtomValue(storeEditMode);
  const targetActive =
    editMode?.mode === "label" || editMode?.mode === "value" ? editMode : null;

  const setEditMode = useSetAtom(storeEditMode);
  const setNodes = useSetAtom(storeNodes);
  const onCorrection = (el: HTMLInputElement | null) => {
    if (!el || !targetActive || correctFlag.current) return;
    correctFlag.current = true;

    const origin =
      nodeObj.content.items[targetActive.index][targetActive.mode] ?? "";

    if (origin === el.value) return;

    const correctionAry = nodeObj.content.items.map((item, i) => {
      return i === targetActive.index
        ? {
            ...item,
            [targetActive.mode]:
              el.value || (targetActive.mode === "value" ? undefined : ""),
          }
        : item;
    });

    const content = { ...nodeObj.content, items: correctionAry };

    setNodes((prev) =>
      prev.map((n) =>
        n.id === nodeObj.id && n.type === "list" ? { ...n, content } : n,
      ),
    );

    patchFn({
      id: nodeObj.id,
      canvasId: nodeObj.canvasId,
      changes: { content },
    });
  };

  useEffect(() => {
    const el = inputEl.current;
    correctFlag.current = false;
    return () => onCorrection(el);
  }, []);
  if (!targetActive) return null;
  const currentItem = nodeObj.content.items[targetActive.index];
  if (!currentItem) return;
  return (
    <TextField.Input
      ref={inputEl}
      width={nodeObj.width}
      index={targetActive.index}
      mode={targetActive.mode}
      defaultValue={currentItem[targetActive.mode]}
      onBlur={(e) => {
        onCorrection(e.currentTarget);
        setEditMode(null);
      }}
    />
  );
}

export default NodeUnitListTextFiled;
