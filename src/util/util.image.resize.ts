const IMAGE_MAX_SIZE = 1280;

export const utilImageResize = async (img: File) => {
  const bitmap = await createImageBitmap(img);
  const ratio = bitmap.width / bitmap.height;

  const scale = Math.min(
    1,
    IMAGE_MAX_SIZE / Math.max(bitmap.width, bitmap.height),
  );
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);

  const canvas = new OffscreenCanvas(width, height);
  canvas.getContext("2d")?.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  const blob = await canvas.convertToBlob({ type: "image/webp", quality: 0.8 });

  return { blob, ratio };
};
