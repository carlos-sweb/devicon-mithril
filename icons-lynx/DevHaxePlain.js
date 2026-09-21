import _attrs from '../default_attrs.js'
import { lynxIcon } from '../lynx_svg.js'

/** Mithril-lynx component for the devicon "haxe-plain" icon. */
const DevHaxePlain = lynxIcon(`<path fill="#EA8220" d="M0 0h32.3L64 16 96.3 0H128v32.6L111.8 64 128 95.8V128H95.2L64 112.1 32.6 128H0V94.7L15.7 64 0 31.8z"/>`, (size) => ({ ..._attrs(size) }), 128)

export default DevHaxePlain
