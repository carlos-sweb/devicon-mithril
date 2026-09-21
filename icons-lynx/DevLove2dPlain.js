import _attrs from '../default_attrs.js'
import m from 'mithril-runtime'

/** Mithril-lynx component for the devicon "love2d-plain" icon. */
const DevLove2dPlain = {
  view: (vnode) => m(
    'svg',
    { ..._attrs(vnode.attrs?.size), ...(vnode.attrs || {}), content: `<path fill="#fff" d="M64 0c35.323 0 64 28.677 64 64s-28.677 64-64 64S0 99.323 0 64 28.677 0 64 0Zm-.074 98.715-.023.013h.045zm0 0c55.886-32.209 29.426-58.095 16.754-61.13-8.49-2.032-14.024 3.276-16.754 7.004-2.73-3.728-8.265-9.036-16.754-7.004C34.5 40.619 8.038 66.506 63.926 98.715Z"/>` }
  )
}

export default DevLove2dPlain
