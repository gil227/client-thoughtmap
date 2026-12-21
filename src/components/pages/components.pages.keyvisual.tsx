import styled from "@emotion/styled";
import srcBrain from "@src/assets/icon/thoughtmap_icon_brand.webp";
import srcCloud from "@src/assets/icon/thoughtmap_icon_cloud.webp";
import srcInfinity from "@src/assets/icon/thoughtmap_icon_infinity.webp";
import srcPostIt from "@src/assets/icon/thoughtmap_icon_postit.webp";
import srcTalkBalloon from "@src/assets/icon/thoughtmap_icon_talkballoon.webp";

const Wrapper = {
  keyVisual: styled.div({
    position: "relative",
    height: "275px",
    background: "linear-gradient(180deg, #372D50 0%, #1A1A22 100%)",
    img: {
      position: "absolute",
      zIndex: 9,
      pointerEvents: "none",
    },
  }),
};

const Image = {
  brain: styled.img({
    width: "197px",
    bottom: "-40px",
    left: 0,
    right: 0,
    margin: "0 auto",
  }),
  cloud: styled.img({
    width: "184px",
    top: "-21px",
    right: "-45px",
  }),
  infinity: styled.img({
    width: "57px",
    bottom: 0,
    right: "30px",
    transform: "translateY(50%)",
  }),
  postIt: styled.img({
    width: "146px",
    bottom: "-84px",
    left: "-30px",
    transform: "rotate(-10deg)",
  }),
  talkBalloon: styled.img({
    width: "68px",
    top: "66px",
    left: "36px",
    transform: "rotate(-12deg)",
  }),
};

export function ComponentsPagesKeyVisual() {
  return (
    <Wrapper.keyVisual>
      <Image.brain src={srcBrain} alt={""} />
      <Image.cloud src={srcCloud} alt={""} />
      <Image.infinity src={srcInfinity} alt={""} />
      <Image.postIt src={srcPostIt} alt={""} />
      <Image.talkBalloon src={srcTalkBalloon} alt={""} />
    </Wrapper.keyVisual>
  );
}
