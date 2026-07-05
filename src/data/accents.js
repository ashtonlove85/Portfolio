// Accent palette per stall. Each entry drives the awning stripes, the warm
// glow behind the stall, and the sign highlight. Values are raw hex so they
// can be used in inline gradients / box-shadows.
export const accents = {
  ember: { glow: '#ff8c42', stripe: '#ffb347', dark: '#b8531f', sign: '#ffd27d' },
  rose: { glow: '#ff5d73', stripe: '#ff8fa3', dark: '#b83049', sign: '#ffc2cd' },
  teal: { glow: '#2fd6c3', stripe: '#7ff0e2', dark: '#177a70', sign: '#b7f5ec' },
  violet: { glow: '#9b6bff', stripe: '#c3a3ff', dark: '#5e37b3', sign: '#ddccff' },
  lime: { glow: '#a6e22e', stripe: '#d4f57a', dark: '#6b9417', sign: '#e8ffb0' },
}

export const getAccent = (token) => accents[token] ?? accents.ember
