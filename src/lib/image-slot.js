// Production stand-in for the Claude Design <image-slot> element.
// Same attributes (id, shape, radius, fit, placeholder, src), no drag-and-drop editing.
// The photo comes from src/images.js by id, then the src attribute, else a placeholder.
import { IMAGES } from '../images.js';

const css = `
:host{display:block;position:relative;width:100%;height:100%;aspect-ratio:3/2;overflow:hidden;
  font:13px/1.3 'Inter Tight',system-ui,sans-serif;background:rgba(127,127,127,.08)}
img{position:absolute;inset:0;width:100%;height:100%;display:block}
.empty{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;
  gap:8px;padding:12px;text-align:center;opacity:.75;border:1.5px dashed currentColor;border-radius:inherit;
  box-sizing:border-box}
.empty svg{opacity:.7}`;

const icon = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" ' +
  'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/>' +
  '<circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>';

function radiusFor(el) {
  const shape = (el.getAttribute('shape') || 'rounded').toLowerCase();
  if (shape === 'circle') return '50%';
  if (shape === 'pill') return '9999px';
  if (shape === 'rect') return '0';
  const n = parseFloat(el.getAttribute('radius'));
  return (Number.isFinite(n) ? n : 12) + 'px';
}

class ImageSlot extends HTMLElement {
  static get observedAttributes() { return ['id', 'src', 'shape', 'radius', 'fit', 'placeholder']; }
  constructor() { super(); this.attachShadow({ mode: 'open' }); }
  connectedCallback() { this.render(); }
  attributeChangedCallback() { if (this.isConnected) this.render(); }
  render() {
    const src = IMAGES[this.id] || this.getAttribute('src');
    const label = this.getAttribute('placeholder') || 'Image';
    this.style.borderRadius = radiusFor(this);
    const root = this.shadowRoot;
    root.innerHTML = `<style>${css}</style>`;
    if (src) {
      const img = document.createElement('img');
      img.src = src;
      img.alt = label;
      img.loading = 'lazy';
      img.style.objectFit = this.getAttribute('fit') || 'cover';
      root.appendChild(img);
    } else {
      const box = document.createElement('div');
      box.className = 'empty';
      box.innerHTML = icon;
      const cap = document.createElement('span');
      cap.textContent = label;
      box.appendChild(cap);
      root.appendChild(box);
    }
  }
}

if (!customElements.get('image-slot')) customElements.define('image-slot', ImageSlot);
