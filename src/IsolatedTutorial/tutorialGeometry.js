export function fitTutorialPanel({ targets, viewport, panel, placement = 'auto', gap = 18, margin = 12 }) {
  const maxWidth = Math.max(0, viewport.width - margin * 2);
  const width = Math.min(panel.width, maxWidth);
  const height = Math.min(panel.height, Math.max(0, viewport.height - margin * 2));
  const clamp = (value, low, high) => Math.max(low, Math.min(value, Math.max(low, high)));
  if (!targets.length) {
    return {
      left: clamp((viewport.width - width) / 2, margin, viewport.width - width - margin),
      top: clamp((viewport.height - height) / 2, margin, viewport.height - height - margin),
      side: 'center',
    };
  }

  const union = {
    left: Math.min(...targets.map((r) => r.left)),
    top: Math.min(...targets.map((r) => r.top)),
    right: Math.max(...targets.map((r) => r.right)),
    bottom: Math.max(...targets.map((r) => r.bottom)),
  };
  const centerX = (union.left + union.right) / 2;
  const centerY = (union.top + union.bottom) / 2;
  const alignedX = clamp(centerX - width / 2, margin, viewport.width - width - margin);
  const alignedY = clamp(centerY - height / 2, margin, viewport.height - height - margin);

  const options = {
    right: { left: union.right + gap, top: alignedY },
    left: { left: union.left - gap - width, top: alignedY },
    bottom: { left: alignedX, top: union.bottom + gap },
    top: { left: alignedX, top: union.top - gap - height },
  };
  const order = [...new Set([placement, 'bottom', 'top', 'right', 'left'])].filter((side) => options[side]);
  const fits = ({ left, top }) => left >= margin && top >= margin && left + width <= viewport.width - margin && top + height <= viewport.height - margin;
  const side = order.find((name) => fits(options[name]));
  const position = side ? options[side] : { left: viewport.width - width - margin, top: viewport.height - height - margin };
  return {
    left: clamp(position.left, margin, viewport.width - width - margin),
    top: clamp(position.top, margin, viewport.height - height - margin),
    side: side ?? 'corner',
  };
}
