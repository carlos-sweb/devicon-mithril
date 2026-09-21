import _attrs from '../default_attrs.js'
import m from 'mithril-runtime'

/** Mithril-lynx component for the devicon "stenciljs-plain" icon. */
const DevStenciljsPlain = {
  view: (vnode) => m(
    'svg',
    { ..._attrs(vnode.attrs?.size), ...(vnode.attrs || {}), content: `<path fill="#000" d="M58.049 15 31.467 43.83h49.19L107.198 15H58.05zM26.652 49.17 0 78h101.348L128 49.17H26.652zM47.088 83l-1.703 1.953L21 112h48.592L96 83H47.088z"/>` }
  )
}

export default DevStenciljsPlain
