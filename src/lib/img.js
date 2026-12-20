export const srcSet = (base, item) => item.widths.map((w) => `${base}/${item.id}-${w}.webp ${w}w`).join(', ');
export const pick = (base, item, w) => {
  const widths = item.widths;
  const best = widths.find((x) => x >= w) || widths[widths.length - 1];
  return `${base}/${item.id}-${best}.webp`;
};
export const blurBg = (item) => ({ backgroundImage: `url(${item.blur})`, backgroundSize: 'cover', backgroundPosition: 'center' });
