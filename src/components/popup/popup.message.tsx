import styled from "@emotion/styled";
import FramePopup from "@src/components/frame/frame.popup.tsx";

interface IPopupMessage {
  title: string;
  message: string;
  isOpen: boolean;
  onClose?: () => void;
}

const Text = {
  Title: styled.h2({
    fontWeight: "bold",
    fontSize: "18px",
    color: "#fff",
  }),
  Message: styled.p({
    marginTop: "8px",
    fontWeight: "400",
    fontSize: "14px",
    lineHeight: 1.55,
    color: "#929094",
    whiteSpace: "pre-line",
  }),
};

function PopupMessage({ title, message, isOpen, onClose }: IPopupMessage) {
  return (
    <FramePopup isOpen={isOpen} onClose={onClose}>
      <Text.Title>{title}</Text.Title>
      <Text.Message>{message}</Text.Message>
    </FramePopup>
  );
}

export default PopupMessage;
