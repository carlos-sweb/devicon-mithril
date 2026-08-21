import _attrs from '../default_attrs.js'
import m from 'mithril'

/** Mithril component for the devicon "vite-original" icon. */
const DevViteOriginal = {
  view: (vnode) => m(
    'svg',
    { ..._attrs(vnode.attrs?.size), ...(vnode.attrs || {}) },
    m.trust(`<path fill="#006bff" d="M128 3.83 48.72 22.547 36.977 124.17ZM39.464 24.264 0 33.167l35.658 90.604Z"/>`)
  )
}

export default DevViteOriginal
