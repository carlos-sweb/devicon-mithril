import _attrs from '../default_attrs.js'
import m from 'mithril-runtime'

/** Mithril-lynx component for the devicon "veevalidate-original" icon. */
const DevVeevalidateOriginal = {
  view: (vnode) => m(
    'svg',
    { ..._attrs(vnode.attrs?.size), ...(vnode.attrs || {}), content: `<path fill="#04c971" d="m0 8.574 64 110.852L128 8.574h-21.408l-10.705 18.54L64 82.343l-31.887-55.23h21.979L64 44.27l9.908-17.158L84.611 8.574H0z"/>` }
  )
}

export default DevVeevalidateOriginal
