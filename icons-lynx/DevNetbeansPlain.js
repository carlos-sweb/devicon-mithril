import _attrs from '../default_attrs.js'
import m from 'mithril-runtime'

/** Mithril-lynx component for the devicon "netbeans-plain" icon. */
const DevNetbeansPlain = {
  view: (vnode) => m(
    'svg',
    { ..._attrs(vnode.attrs?.size), ...(vnode.attrs || {}), content: `<path fill="#1e6abf" d="M64 0 6.223 32v64.445L64 128l57.777-31.555V32L64 0zm0 24 34.545 19.865L64 63.297 29.455 43.865 64 24zM29.445 46.154 63 65.03v36.39L29.445 82.966v-36.81zm69.11 0v36.81L65 101.42V65.03l33.555-18.876z"/>` }
  )
}

export default DevNetbeansPlain
