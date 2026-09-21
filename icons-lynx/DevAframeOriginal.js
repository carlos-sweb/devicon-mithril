import _attrs from '../default_attrs.js'
import m from 'mithril-runtime'

/** Mithril-lynx component for the devicon "aframe-original" icon. */
const DevAframeOriginal = {
  view: (vnode) => m(
    'svg',
    { ..._attrs(vnode.attrs?.size), ...(vnode.attrs || {}), content: `<path fill="#ee295f" d="M0 0h128v128H0z"/><path fill="#fff" d="M82.11 85.431H41.958l-8.365 26.07H25.09l31.926-95.5h10.456l31.787 95.5h-8.783zm-2.23-7.11L62.173 22.833 44.189 78.321z"/>` }
  )
}

export default DevAframeOriginal
