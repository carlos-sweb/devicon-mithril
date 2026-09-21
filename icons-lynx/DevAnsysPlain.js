import _attrs from '../default_attrs.js'
import m from 'mithril-runtime'

/** Mithril-lynx component for the devicon "ansys-plain" icon. */
const DevAnsysPlain = {
  view: (vnode) => m(
    'svg',
    { ..._attrs(vnode.attrs?.size), ...(vnode.attrs || {}), content: `<path fill="#000000" d="M46.883 8.313 0 119.679h32.013L77.153 8.313zM82.593 11.824 67.42 49.262l28.545 70.425H128z"/>` }
  )
}

export default DevAnsysPlain
