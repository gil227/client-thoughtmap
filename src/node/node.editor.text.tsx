import styled from "@emotion/styled";
import type { IHooksNode, TNodeText } from "@src/interface/interface.api.ts";
import { canvasDashboardToViewport } from "@src/canvas/canvas.transform.ts";
import { useAtom, useAtomValue, useSetAtom } from "jotai";
import { storeViewport } from "@src/store/store.viewport.ts";
import { NODE } from "@src/constant/constant.ts";
import { useEffect, useRef } from "react";
import { storeEditMode, storeNodes } from "@src/store/store.nodes.ts";
import { utilNodeCalcHeight } from "@src/util/util.node.ts";

interface INodeWrapperCSS {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface ITextFiledCSS {
  y: number;
  width: number;
  height: number;
}

interface IProps {
  nodeObj: TNodeText;
  patchFn: IHooksNode["onPatch"];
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
      pointerEvents: "auto",
      left: `${styleInfo.x}px`,
      top: `${styleInfo.y}px`,
      width: `${styleInfo.width}px`,
      height: `${styleInfo.height}px`,
      transform: `scale(${scale})`,
      transformOrigin: "0 0",
    }),
  ),
};

const TextFiled = {
  input: styled.input<{ styleInfo: ITextFiledCSS }>(({ styleInfo }) => ({
    position: "absolute",
    backgroundColor: NODE.BASE_BG,
    width: `${styleInfo.width}px`,
    height: `${NODE.FONT_LINE_HEIGHT}px`,
    top: `${NODE.PADDING}px`,
    left: `${NODE.PADDING}px`,
    font: `${NODE.FONT_TITLE}/${NODE.FONT_LINE_HEIGHT}px ${NODE.FONT_FAMILY}`,
    letterSpacing: NODE.FONT_LETTER_SPACING,
    color: NODE.FONT_COLOR_TITLE,
    border: "none",
    outline: "none",
  })),
  textArea: styled.textarea<{ styleInfo: ITextFiledCSS }>(({ styleInfo }) => ({
    position: "absolute",
    left: 0,
    right: 0,
    border: "none",
    backgroundColor: NODE.BASE_BG,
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
  const originValue = useRef({
    title: nodeObj.content.title ?? "",
    body: nodeObj.content.body ?? "",
  });
  const currentValue = {
    title: nodeObj.content.title ?? "",
    body: nodeObj.content.body ?? "",
  };
  const correctionFlag = useRef(false);
  const textTitleEl = useRef<HTMLInputElement | null>(null);
  const textAreaEl = useRef<HTMLTextAreaElement | null>(null);
  const [editMode, setEditMode] = useAtom(storeEditMode);
  const setNodes = useSetAtom(storeNodes);
  const viewport = useAtomValue(storeViewport);
  const { x, y } = canvasDashboardToViewport(viewport, {
    x: nodeObj.positionX,
    y: nodeObj.positionY,
  });

  const onCorrection = (el: HTMLTextAreaElement | HTMLInputElement | null) => {
    if (!el) return;
    if (correctionFlag.current) return;
    correctionFlag.current = true;

    const isTitle = el instanceof HTMLInputElement;
    const origin = isTitle
      ? originValue.current.title
      : originValue.current.body;
    if (origin === el.value) return;

    const content = isTitle
      ? { ...nodeObj.content, title: el.value }
      : { ...nodeObj.content, body: el.value || undefined };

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

  const wrapperNodeStyle = {
    width: nodeObj.width,
    height: nodeObj.height,
    x,
    y,
  };

  const textFieldStyle = {
    width: nodeObj.width - NODE.PADDING * 2,
    height: nodeObj.height - NODE.PADDING * 2 - NODE.FONT_LINE_HEIGHT,
    y: NODE.PADDING + NODE.FONT_TITLE_TEXT_SPACING + NODE.FONT_LINE_HEIGHT,
  };

  useEffect(() => {
    const el = textAreaEl.current ?? textTitleEl.current;
    correctionFlag.current = false;
    return () => onCorrection(el);
  }, []);

  return (
    <Wrapper.cover>
      <Wrapper.node styleInfo={wrapperNodeStyle} scale={viewport.scale}>
        {editMode === "title" ? (
          <TextFiled.input
            ref={textTitleEl}
            styleInfo={textFieldStyle}
            defaultValue={currentValue.title}
            onBlur={(e) => {
              onCorrection(e.currentTarget);
              setEditMode(null);
            }}
          />
        ) : (
          <TextFiled.textArea
            styleInfo={textFieldStyle}
            defaultValue={currentValue.body}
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
          ></TextFiled.textArea>
        )}
      </Wrapper.node>
    </Wrapper.cover>
  );
}

export default NodeEditorText;
