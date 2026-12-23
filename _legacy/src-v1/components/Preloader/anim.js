export const opacity = {
  initial: {
    opacity: 0,
  },
  enter: {
    opacity: 1,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.22, ease: 'easeIn' },
  },
};

export const slideUp = {
  initial: {
    y: 0,
    opacity: 1,
  },
  exit: {
    y: '-150vh',
    opacity: 0,
    transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1], delay: 0.04 },
  },
};
