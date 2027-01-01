import { useEffect, useRef } from "react";
import type { MouseEvent, ReactNode } from "react";
import styled from "@emotion/styled";
import { NODE } from "@src/constant/constant.ts";
import iconCloud from "@src/assets/thoughtmap_cloude_mat.webp";

interface IFramePopupCreate {
  isOpen: boolean;
  isPending: boolean;
  onClose: () => void;
  onCreate: () => void;
  children: ReactNode;
}

const COLOR = {
  BG: "#1E1D22",
};

const TAB_LINE =
  "M16.3 0A10 10 0 0 0 26.13 -8.16A66 66 0 0 1 155.87 -8.16A10 10 0 0 0 165.7 0";

const Wrapper = {
  dialog: styled.dialog({
    margin: "auto",
    padding: 0,
    width: "360px",
    border: `1px solid ${NODE.BASE_BORDER_COLOR}`,
    borderRadius: "16px",
    background: COLOR.BG,
    overflow: "visible",
    "::backdrop": {
      background: "rgba(0, 0, 0, 0.6)",
    },
  }),
  form: styled.form({
    position: "relative",
    padding: "88px 24px 24px 24px",
  }),
};

const Icon = {
  tab: styled.svg({
    position: "absolute",
    top: "-63.5px",
    left: "-1px",
  }),
  cloud: styled.img({
    position: "absolute",
    top: "-68px",
    left: "15px",
    width: "145px",
    pointerEvents: "none",
  }),
};

const Button = {
  close: styled.button({
    position: "absolute",
    top: "20px",
    right: "20px",
    width: "24px",
    height: "24px",
    fontSize: "28px",
    lineHeight: 1,
    color: "#A1A1AA",
    ":disabled": {
      opacity: 0.35,
      cursor: "default",
    },
  }),
};

function FramePopupCreate({
  isOpen,
  isPending,
  onClose,
  onCreate,
  children,
}: IFramePopupCreate) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const onClickDim = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget && !isPending) onClose();
  };

  return (
    <Wrapper.dialog
      ref={dialogRef}
      onClose={onClose}
      onCancel={(e) => {
        // ESC로 닫히는 것을 막는다
        if (isPending) e.preventDefault();
      }}
      onClick={onClickDim}
    >
      <Wrapper.form
        onSubmit={(e) => {
          e.preventDefault();
          onCreate();
        }}
      >
        <Icon.tab
          width="182"
          height="65"
          viewBox="0 -63 182 65"
          fill="none"
          aria-hidden
        >
          <path d={`${TAB_LINE}V1H16.3Z`} fill={COLOR.BG} />
          <path d={TAB_LINE} stroke={NODE.BASE_BORDER_COLOR} />
        </Icon.tab>
        <Icon.cloud src={iconCloud} alt="" />
        {children}
        <Button.close
          type="button"
          aria-label="닫기"
          disabled={isPending}
          onClick={onClose}
        >
          ×
        </Button.close>
      </Wrapper.form>
    </Wrapper.dialog>
  );
}

export default FramePopupCreate;
