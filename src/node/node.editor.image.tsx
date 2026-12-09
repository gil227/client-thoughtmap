import styled from "@emotion/styled";
import { NODE } from "@src/constant/constant.ts";
import type { IHooksNode, TNodeImage } from "@src/interface/interface.api.ts";
import React, { useEffect, useRef } from "react";
import { useSetAtom } from "jotai";
import { storeEditMode } from "@src/store/store.nodes.ts";
import { ComponentsApiLoading } from "@src/components/api/components.api.loading.tsx";

interface IProps {
  nodeObj: TNodeImage;
  uploadFn: IHooksNode["uploadImage"];
}

interface IInputFiledCSS {
  y: number;
  width: number;
  height: number;
}

const ImageFiled = {
  label: styled.label<{ styleInfo: IInputFiledCSS }>(({ styleInfo }) => ({
    position: "absolute",
    left: 0,
    right: 0,
    border: "none",
    backgroundColor: "transparent",
    top: `${styleInfo.y}px`,
    width: `${styleInfo.width}px`,
    height: `${styleInfo.height}px`,
    margin: "0 auto",
    outline: "none",
    pointerEvents: "auto",
  })),
  input: styled.input({
    display: "none",
  }),
};

function NodeEditorImage({ nodeObj, uploadFn }: IProps) {
  const setEditMode = useSetAtom(storeEditMode);
  const inputEl = useRef<HTMLInputElement | null>(null);
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.currentTarget.files?.[0];
    if (!file) return;

    uploadFn.fetch({ node: nodeObj, file: file });
  };
  const inputFieldStyle = {
    width: nodeObj.width - NODE.PADDING * 2,
    height:
      nodeObj.height -
      NODE.PADDING * 2 -
      NODE.FONT_LINE_HEIGHT -
      NODE.FONT_TITLE_TEXT_SPACING,
    y: NODE.PADDING + NODE.FONT_TITLE_TEXT_SPACING + NODE.FONT_LINE_HEIGHT,
  };

  useEffect(() => {
    const el = inputEl.current;
    if (!el) return;

    const onCancel = () => setEditMode(null);
    el.addEventListener("cancel", onCancel);
    el.click();

    return () => el.removeEventListener("cancel", onCancel);
  }, []);
  return (
    <ImageFiled.label styleInfo={inputFieldStyle}>
      {uploadFn.isPending ? (
        <ComponentsApiLoading />
      ) : (
        <ImageFiled.input
          ref={inputEl}
          type={"file"}
          accept={"image/*"}
          onChange={onChange}
        />
      )}
    </ImageFiled.label>
  );
}

export default NodeEditorImage;
