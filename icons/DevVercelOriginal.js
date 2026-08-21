import _attrs from '../default_attrs.js'
import m from 'mithril'

/** Mithril component for the devicon "vercel-original" icon. */
const DevVercelOriginal = {
  view: (vnode) => m(
    'svg',
    { ..._attrs(vnode.attrs?.size), ...(vnode.attrs || {}) },
    m.trust(`<path d="M64.002 8.576 128 119.424H0Zm0 0"/>`)
  )
}

export default DevVercelOriginal
