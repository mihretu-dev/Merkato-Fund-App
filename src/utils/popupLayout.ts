export function getPopupLayout(width: number, height: number, topInset: number, bottomInset: number) {
  const availableWidth = Math.max(0, width - 24);
  const availableHeight = Math.max(0, height - topInset - bottomInset - 24);
  const panelWidth = Math.min(520, availableWidth, Math.max(0, width * 0.9));
  const scale = Math.max(0.8, Math.min(1.15, panelWidth / 350, availableHeight / 520));
  return {
    width: panelWidth,
    maxHeight: availableHeight,
    scale,
    padding: Math.round(20 * scale),
    gap: Math.round(12 * scale),
    verticalSpace: Math.round(18 * scale),
  };
}
