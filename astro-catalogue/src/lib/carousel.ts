export function createCarousel(carousel: HTMLElement) {
  const mainSet = carousel.querySelector<HTMLElement>('.product-carousel__set-main');

  if (!mainSet) {
    return;
  }

  let animationFrameId: number | null = null;
  let lastFrameTime = 0;

  const getSetWidth = () => mainSet.getBoundingClientRect().width;

  const autoScroll = (time: number) => {
    const delta = time - lastFrameTime;
    lastFrameTime = time;

    carousel.scrollLeft += delta * 0.03;

    animationFrameId = requestAnimationFrame(autoScroll);
  };

  const start = () => {
    if (animationFrameId !== null) return;

    lastFrameTime = performance.now();
    animationFrameId = requestAnimationFrame(autoScroll);
  };

  const stop = () => {
    if (animationFrameId === null) return;

    cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
  };

  const handleScroll = () => {
    const setWidth = getSetWidth();

    if (carousel.scrollLeft <= 0) {
      carousel.scrollLeft += setWidth;
    }

    if (carousel.scrollLeft > setWidth * 2) {
      carousel.scrollLeft -= setWidth;
    }
  };

  const handleMouseEnter = () => {
    stop();
  };

  const handleMouseLeave = () => {
    start();
  };

  carousel.addEventListener('scroll', handleScroll);
  carousel.addEventListener('mouseenter', handleMouseEnter);
  carousel.addEventListener('mouseleave', handleMouseLeave);

  carousel.scrollLeft = getSetWidth();

  const destroy = () => {
    stop();

    carousel.removeEventListener('scroll', handleScroll);
    carousel.removeEventListener('mouseenter', handleMouseEnter);
    carousel.removeEventListener('mouseleave', handleMouseLeave);
  };

  return {
    start,
    stop,
    destroy,
  };
}
