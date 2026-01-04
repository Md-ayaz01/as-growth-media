import LocomotiveScroll from "locomotive-scroll";
import "locomotive-scroll/dist/locomotive-scroll.css";

let scrollInstance = null;

export const initLocoScroll = (containerRef) => {
  if (scrollInstance) scrollInstance.destroy();

  scrollInstance = new LocomotiveScroll({
    el: containerRef.current,
    smooth: true,
    multiplier: 1,
    class: "is-reveal",
    getDirection: true,
  });

  return scrollInstance;
};

export const updateLocoScroll = () => {
  if (scrollInstance) scrollInstance.update();
};

export const destroyLocoScroll = () => {
  if (scrollInstance) scrollInstance.destroy();
};
