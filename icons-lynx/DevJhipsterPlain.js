import _attrs from '../default_attrs.js'
import m from 'mithril-runtime'

/** Mithril-lynx component for the devicon "jhipster-plain" icon. */
const DevJhipsterPlain = {
  view: (vnode) => m(
    'svg',
    { ..._attrs(vnode.attrs?.size), ...(vnode.attrs || {}), content: `<path fill="#4289c7" d="M110.449 38.247c-13.093-.152-33.77 9.322-46.311 15.793-18.314-9.337-54.287-25.22-58.36-8.215C.288 68.745-5.883 86.17 11.034 89.39 22.804 91.63 49.018 76.426 63.9 66.958c14.821 9.448 41.307 24.86 53.117 22.567 16.896-3.283 10.67-20.782 5.127-43.777-1.287-5.34-5.693-7.43-11.695-7.5z"/>` }
  )
}

export default DevJhipsterPlain
