import _attrs from '../default_attrs.js'
import m from 'mithril-runtime'

/** Mithril-lynx component for the devicon "angularmaterial-original" icon. */
const DevAngularmaterialOriginal = {
  view: (vnode) => m(
    'svg',
    { ..._attrs(vnode.attrs?.size), ...(vnode.attrs || {}), content: `<path fill="#ffa726" d="M63.934.656 5.25 21.66l8.863 77.719 49.82 27.77 49.887-27.77 9.059-77.719Zm0 0"/><path fill="#fb8c00" d="M63.934.656v126.492l49.886-27.77 9.059-77.718Zm0 0"/><path fill="#ffe0b2" d="m72.797 96.688-41.55-20.02 23.827-14.703L96.887 82.05Zm0 0"/><path fill="#fff3e0" d="m72.797 81.262-41.55-20.086 23.827-14.637 41.813 20.086Zm0 0"/><path fill="#fff" d="m72.797 65.84-41.55-20.09 23.827-14.703 41.813 20.086Zm0 0"/>` }
  )
}

export default DevAngularmaterialOriginal
