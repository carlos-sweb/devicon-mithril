import _attrs from '../default_attrs.js'
import m from 'mithril'

/** Mithril component for the devicon "reflex-plain" icon. */
const DevReflexPlain = {
  view: (vnode) => m(
    'svg',
    { ..._attrs(vnode.attrs?.size), ...(vnode.attrs || {}) },
    m.trust(`<path fill="#664ec6" d="M0 64V0h128v128H0Zm48.1 23.783V71.08h32.067V55.582H48.1V39.015h31.8v16.033h16.3v-31.8H31.8v81.236h16.3zm48.1.267V71.616H79.9v32.868h16.3z"/>`)
  )
}

export default DevReflexPlain
