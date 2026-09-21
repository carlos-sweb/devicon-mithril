import _attrs from '../default_attrs.js'
import m from 'mithril-runtime'

/** Mithril-lynx component for the devicon "stackblitz-line" icon. */
const DevStackblitzLine = {
  view: (vnode) => m(
    'svg',
    { ..._attrs(vnode.attrs?.size), ...(vnode.attrs || {}), content: `<path fill="#1389fd" d="M91.8877 0 19.0635 75.7324h38.0938L35.29 127.459l.8203.541 72.8262-75.7324H70.8428L92.71.541Zm-1.1504 2.6406L69.335 53.2676h37.252l-69.3224 72.0898 21.3985-50.625h-37.25z"/>` }
  )
}

export default DevStackblitzLine
