import previews from "./blur.json";

/** A tiny blurred preview that fills the space until the photo arrives. */
export function blur(src: string) {
  const blurDataURL = (previews as Record<string, string>)[src];
  return blurDataURL ? ({ placeholder: "blur", blurDataURL } as const) : {};
}
