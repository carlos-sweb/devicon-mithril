import _attrs from '../default_attrs.js'
import m from 'mithril-runtime'

/** Mithril-lynx component for the devicon "julia-plain" icon. */
const DevJuliaPlain = {
  view: (vnode) => m(
    'svg',
    { ..._attrs(vnode.attrs?.size), ...(vnode.attrs || {}), content: `<circle cx="29.1" cy="94.2" r="29.1"/><circle cx="98.9" cy="94.2" r="29.1"/><circle cx="64" cy="33.8" r="29.1"/>` }
  )
}

export default DevJuliaPlain
