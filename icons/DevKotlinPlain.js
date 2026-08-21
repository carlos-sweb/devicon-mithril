import _attrs from '../default_attrs.js'
import m from 'mithril'

/** Mithril component for the devicon "kotlin-plain" icon. */
const DevKotlinPlain = {
  view: (vnode) => m(
    'svg',
    { ..._attrs(vnode.attrs?.size), ...(vnode.attrs || {}) },
    m.trust(`<path fill="#c711e1" d="M112.484 112.484H15.516V15.516h96.968L64 64Zm0 0"/>`)
  )
}

export default DevKotlinPlain
