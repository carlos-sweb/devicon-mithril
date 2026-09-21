import _attrs from '../default_attrs.js'
import m from 'mithril-runtime'

/** Mithril-lynx component for the devicon "processing-plain" icon. */
const DevProcessingPlain = {
  view: (vnode) => m(
    'svg',
    { ..._attrs(vnode.attrs?.size), ...(vnode.attrs || {}), content: `<path d="M70.402 4.64v28.77c22.375 0 28.77 11.988 28.77 23.973 0 11.988-6.395 23.976-28.77 23.976v28.766c35.16 0 57.535-26.371 57.535-52.742S105.564 4.64 70.403 4.64ZM58.895 29.575 32.582 64.656 25.73 50.95 0 63.816l13.285 26.57L1.36 106.29l23.012 17.262 57.54-76.715Zm0 0" fill="#1f34ab"/>` }
  )
}

export default DevProcessingPlain
