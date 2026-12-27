/** For images with a small `sizes` or a fixed width. */
export const imageSizes = [64, 128, 256, 384];
/** For images as wide as the screen. */
export const deviceSizes = [640, 828, 1200, 1600, 1920, 2400];
/** Every width made by scripts/optimize-images.mjs, smallest first. */
export const widths = [...imageSizes, ...deviceSizes];
