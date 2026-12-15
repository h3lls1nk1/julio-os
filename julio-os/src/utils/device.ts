export function isSmallScreen(): boolean {
  return window.matchMedia("(max-width: 1023px)").matches;
}

export function isTouchDevice(): boolean {
  return window.matchMedia("(hover: none) and (pointer: coarse)").matches;
}

export function shouldUseSimpleView(): boolean {
  return isSmallScreen() || isTouchDevice();
}
