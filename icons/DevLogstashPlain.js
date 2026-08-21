import _attrs from '../default_attrs.js'
import m from 'mithril'

/** Mithril component for the devicon "logstash-plain" icon. */
const DevLogstashPlain = {
  view: (vnode) => m(
    'svg',
    { ..._attrs(vnode.attrs?.size), ...(vnode.attrs || {}) },
    m.trust(`<path fill="#fec514" d="M8 0v80c0 26.508 21.492 48 48 48h4V48C60 21.488 38.508 0 12 0Zm64 80v48h44V80Zm0 0"/>`)
  )
}

export default DevLogstashPlain
