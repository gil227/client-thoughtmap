import { useEffect, useRef } from "react";
import type { MouseEvent, ReactNode } from "react";
import styled from "@emotion/styled";
import { NODE } from "@src/constant/constant.ts";
import iconPopup from "@src/assets/icon/thoughtmap_icon_popup.png";

interface IFramePopup {
  isOpen: boolean;
  onClose?: () => void;
  children: ReactNode;
}

const Wrapper = {
  dialog: styled.dialog({
    margin: "auto",
    padding: 0,
    width: "320px",
    border: `1px solid ${NODE.BASE_BORDER_COLOR}`,
    borderRadius: "20px",
    background: "#1E1D22",
    // 아이콘이 박스 위로 튀어나오므로 잘리지 않게 한다
    overflow: "visible",
    "::backdrop": {
      background: "rgba(0, 0, 0, 0.6)",
    },
  }),
  article: styled.article({
    position: "relative",
    padding: "84px 24px 24px 24px",
  }),
};

const Icon = {
  popup: styled.img({
    position: "absolute",
    top: "-52px",
    left: "13px",
    width: "122px",
  }),
};

const Button = {
  confirm: styled.button({
    display: "block",
    width: "100%",
    height: "46px",
    marginTop: "26px",
    background: "#A78BF5",
    fontSize: "15px",
    color: "#1B1433",
    border: "none",
    borderRadius: "30px",
    fontWeight: "700",
    cursor: "pointer",
  }),
  close: styled.button({
    position: "absolute",
    top: "20px",
    right: "18px",
    width: "24px",
    height: "24px",
    padding: 0,
    border: "none",
    background: "transparent",
    fontSize: "28px",
    lineHeight: 1,
    color: "#929094",
    cursor: "pointer",
  }),
};

function FramePopup({ isOpen, onClose, children }: IFramePopup) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const onClickDim = (e: MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!onClose) return dialog.close();
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <Wrapper.dialog ref={dialogRef} onClose={onClose} onClick={onClickDim}>
      <Wrapper.article>
        <Icon.popup src={iconPopup} alt="" />
        {children}
        <Button.confirm type="button" onClick={onClose}>
          확인
        </Button.confirm>
        <Button.close type="button" aria-label="닫기" onClick={onClose}>
          ×
        </Button.close>
      </Wrapper.article>
    </Wrapper.dialog>
  );
}

export default FramePopup;
