import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

export function useCapabilities() {
  const prefersReduced = useReducedMotion();
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    const update = () => setIsTouch(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return {
    prefersReduced: Boolean(prefersReduced),
    isTouch,
    allowHeavyMotion: !prefersReduced && !isTouch,
  };
}
