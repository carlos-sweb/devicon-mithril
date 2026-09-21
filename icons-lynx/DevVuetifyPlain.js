import _attrs from '../default_attrs.js'
import m from 'mithril-runtime'

/** Mithril-lynx component for the devicon "vuetify-plain" icon. */
const DevVuetifyPlain = {
  view: (vnode) => m(
    'svg',
    { ..._attrs(vnode.attrs?.size), ...(vnode.attrs || {}), content: `<path fill="#1697f6" d="M2.668 10.668 33.34 63.797l1.605 2.793 22.883-39.65 9.399-16.273Zm76.336 0L65.297 34.414 40.84 76.79 64 116.922l30.672-53.125 30.66-53.129Zm0 0"/>` }
  )
}

export default DevVuetifyPlain
