import _attrs from '../default_attrs.js'
import m from 'mithril-runtime'

/** Mithril-lynx component for the devicon "jhipster-original" icon. */
const DevJhipsterOriginal = {
  view: (vnode) => m(
    'svg',
    { ..._attrs(vnode.attrs?.size), ...(vnode.attrs || {}), content: `<path fill="#3474ab" d="M74.773 59.758S11.268 22.907 5.78 45.827c-5.49 22.92-11.663 40.34 5.254 43.56 16.917 3.22 63.74-29.629 63.74-29.629z"/><path fill="#4289c7" d="M63.795 54.216c18.19-9.417 54.229-25.553 58.348-8.464 5.543 22.994 11.77 40.492-5.125 43.774-11.856 2.303-38.52-13.247-53.308-22.684-.022-11.171.107-1.616.085-12.626z"/>` }
  )
}

export default DevJhipsterOriginal
