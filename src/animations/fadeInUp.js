export const fadeInUp = {
  initial: {  y: "-50%", x: "50%" },
  animate: {  y: "-50%", x: "-50%" },
  transition: { delay:.2,duration: 1.5, ease: "easeInOut" },
  exit: { opacity: 0, y: -20 },
};
