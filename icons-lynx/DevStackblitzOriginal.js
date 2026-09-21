import _attrs from '../default_attrs.js'
import m from 'mithril-runtime'

/** Mithril-lynx component for the devicon "stackblitz-original" icon. */
const DevStackblitzOriginal = {
  view: (vnode) => m(
    'svg',
    { ..._attrs(vnode.attrs?.size), ...(vnode.attrs || {}), content: `<path fill="#1389fd" d="M20 75.294h37.877L35.597 128 108 52.706H70.123L92.403 0 20 75.294Z"/>` }
  )
}

export default DevStackblitzOriginal
