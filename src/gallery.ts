import type { ImageMetadata } from "astro";
import captions from "./captions.json";
import categories from "./categories.json";

const files = import.meta.glob<ImageMetadata>("./photos/*/*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
});
const captionFor = (key: string) => (captions as Record<string, string>)[key];

/**
 * Every category that has photos, sorted by file name.
 * Files named `x-before.jpg` and `x-after.jpg` become one pair, captioned by `folder/x`.
 */
export const gallery = categories
  .map(({ folder, title }) => {
    const keys = Object.keys(files)
      .map((path) => path.replace("./photos/", ""))
      .filter((key) => key.startsWith(`${folder}/`))
      .sort();
    const image = (key: string) => files[`./photos/${key}`];
    const isPaired = (key: string) => /-(before|after)\.\w+$/.test(key);

    return {
      folder,
      title,
      photos: keys
        .filter((key) => !isPaired(key))
        .map((key) => {
          const caption = captionFor(key);
          return { image: image(key), caption, alt: caption ?? `${title} project by Lambourg Renovations` };
        }),
      pairs: keys
        .filter((key) => /-before\.\w+$/.test(key))
        .map((key) => {
          const name = key.replace(/-before\.\w+$/, "");
          const after = keys.find((other) => other.replace(/-after\.\w+$/, "") === name)!;
          const caption = captionFor(name) ?? title;
          return {
            caption,
            sides: [
              { label: "Before", image: image(key) },
              { label: "After", image: image(after) },
            ],
          };
        }),
    };
  })
  .filter((category) => category.photos.length + category.pairs.length > 0);
