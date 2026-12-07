import styled from "@emotion/styled";
import type { IHooksNode, TNodeText } from "@src/interface/interface.api.ts";
import { useSetAtom } from "jotai";
import { NODE } from "@src/constant/constant.ts";
import { useEffect, useRef } from "react";
import { storeEditMode, storeNodes } from "@src/store/store.nodes.ts";
import { utilNodeCalcHeight } from "@src/util/util.node.ts";

interface ITextFiledCSS {
  y: number;
  width: number;
  height: number;
}

interface IProps {
  nodeObj: TNodeText;
  patchFn: IHooksNode["onPatch"];
}

const TextFiled = {
  textArea: styled.textarea<{ styleInfo: ITextFiledCSS }>(({ styleInfo }) => ({
    position: "absolute",
    left: 0,
    right: 0,
    border: "none",
    backgroundColor: NODE.LINE_COLOR,
    font: `${NODE.FONT_TEXT}/${NODE.FONT_LINE_HEIGHT}px ${NODE.FONT_FAMILY}`,
    letterSpacing: NODE.FONT_LETTER_SPACING,
    color: NODE.FONT_COLOR_TEXT,
    top: `${styleInfo.y}px`,
    width: `${styleInfo.width}px`,
    height: `${styleInfo.height}px`,
    maxHeight: `${NODE.MAX_HEIGHT}px`,
    margin: "0 auto",
    resize: "none",
    outline: "none",
    paddingRight: "2px",
    pointerEvents: "auto",
    "&::-webkit-scrollbar": {
      width: "3px",
    },
    "&::-webkit-scrollbar-track": {
      background: `#222227`,
    },
    "&::-webkit-scrollbar-thumb": {
      background: `#303037`,
    },
  })),
};

function NodeEditorText({ patchFn, nodeObj }: IProps) {
  const originValue = useRef(nodeObj.content.body ?? "");
  const currentValue = nodeObj.content.body ?? "";
  const correctionFlag = useRef(false);
  const textAreaEl = useRef<HTMLTextAreaElement | null>(null);
  const setEditMode = useSetAtom(storeEditMode);
  const setNodes = useSetAtom(storeNodes);

  const onCorrection = (el: HTMLTextAreaElement | HTMLInputElement | null) => {
    if (!el) return;
    if (correctionFlag.current) return;
    correctionFlag.current = true;

    if (originValue.current === el.value) return;

    const content = { ...nodeObj.content, body: el.value || undefined };

    setNodes((prev) =>
      prev.map((n) =>
        n.id === nodeObj.id && n.type === "text" ? { ...n, content } : n,
      ),
    );

    patchFn({
      id: nodeObj.id,
      canvasId: nodeObj.canvasId,
      changes: { content },
    });
  };

  const textFieldStyle = {
    width: nodeObj.width - NODE.PADDING * 2,
    height: nodeObj.height - NODE.PADDING * 2 - NODE.FONT_LINE_HEIGHT,
    y: NODE.PADDING + NODE.FONT_TITLE_TEXT_SPACING + NODE.FONT_LINE_HEIGHT,
  };

  useEffect(() => {
    const el = textAreaEl.current;
    correctionFlag.current = false;
    return () => onCorrection(el);
  }, []);

  return (
    <TextFiled.textArea
      styleInfo={textFieldStyle}
      defaultValue={currentValue}
      ref={textAreaEl}
      onBlur={(e) => {
        onCorrection(e.currentTarget);
        setEditMode(null);
      }}
      onChange={(e) => {
        const content = {
          ...nodeObj.content,
          body: e.currentTarget.value || undefined,
        };

        const height = utilNodeCalcHeight({ ...nodeObj, content });
        if (height === nodeObj.height) return;
        setNodes((prev) => {
          return prev.map((item) =>
            item.id === nodeObj.id ? { ...item, height } : item,
          );
        });
      }}
    />
  );
}

export default NodeEditorText;
