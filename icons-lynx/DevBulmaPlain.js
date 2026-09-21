import _attrs from '../default_attrs.js'
import { lynxIcon } from '../lynx_svg.js'

/** Mithril-lynx component for the devicon "bulma-plain" icon. */
const DevBulmaPlain = lynxIcon(`<path fill="#00D1B2" d="M59.2 0l40 40-24 24 32 31.9L59.4 128l-40-39.9 7.7-56z"/>`, (size) => ({ ..._attrs(size) }), 128)

export default DevBulmaPlain
