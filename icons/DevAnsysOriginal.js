import _attrs from '../default_attrs.js'
import m from 'mithril'

/** Mithril component for the devicon "ansys-original" icon. */
const DevAnsysOriginal = {
  view: (vnode) => m(
    'svg',
    { ..._attrs(vnode.attrs?.size), ...(vnode.attrs || {}) },
    m.trust(`<path fill="#ffb71b" d="M46.883 8.313 0 119.679h32.013L77.153 8.313z"/><path d="M82.593 11.824 67.42 49.262l28.545 70.425H128z"/>`)
  )
}

export default DevAnsysOriginal
