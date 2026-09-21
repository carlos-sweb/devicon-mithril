import _attrs from '../default_attrs.js'
import m from 'mithril-runtime'

/** Mithril-lynx component for the devicon "ktor-original" icon. */
const DevKtorOriginal = {
  view: (vnode) => m(
    'svg',
    { ..._attrs(vnode.attrs?.size), ...(vnode.attrs || {}), content: `<defs>
    <linearGradient id="a" x1="24.941" x2="52.306" y1="24.941" y2="52.306" gradientTransform="rotate(.104) scale(1.21905)" gradientUnits="userSpaceOnUse">
      <stop offset=".296" stop-color="#00afff"/>
      <stop offset=".694" stop-color="#5282ff"/>
      <stop offset="1" stop-color="#945dff"/>
    </linearGradient>
    <linearGradient id="b" x1="53.151" x2="79.023" y1="53.151" y2="79.023" gradientTransform="rotate(.104) scale(1.21905)" gradientUnits="userSpaceOnUse">
      <stop offset=".108" stop-color="#c757bc"/>
      <stop offset=".173" stop-color="#cd5ca9"/>
      <stop offset=".492" stop-color="#e8744f"/>
      <stop offset=".716" stop-color="#f88316"/>
      <stop offset=".823" stop-color="#ff8900"/>
    </linearGradient>
  </defs>
  <path fill="url(#a)" d="M80.457 47.543 47.543 14.629 14.629 47.543l32.914 32.914Zm0 0"/>
  <path fill="url(#b)" d="m47.543 80.457 32.914 32.914 32.914-32.914-32.914-32.914Zm0 0"/>
  <path d="M80.457 47.543H47.543v32.914h32.914Zm0 0"/>` }
  )
}

export default DevKtorOriginal
