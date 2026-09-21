import _attrs from '../default_attrs.js'
import m from 'mithril-runtime'

/** Mithril-lynx component for the devicon "vercel-line" icon. */
const DevVercelLine = {
  view: (vnode) => m(
    'svg',
    { ..._attrs(vnode.attrs?.size), ...(vnode.attrs || {}), content: `<path d="m64.002 8.575-.428.74L0 119.425h128Zm0 1.976 62.289 107.887H1.709Z"/>` }
  )
}

export default DevVercelLine
