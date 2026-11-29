//helper to find image by filename

const images = import.meta.glob("./assets/*.{png,jpg,jpeg,svg,webp}", {
  eager: true,
  import: "default",
});

export function getImage(name) {
  if (!name) return null;
  if (name.startsWith("http")) return name;
  return images[`./assets/${name}`] || null;
}