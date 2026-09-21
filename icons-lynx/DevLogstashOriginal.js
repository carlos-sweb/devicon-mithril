import _attrs from '../default_attrs.js'
import { lynxIcon } from '../lynx_svg.js'

/** Mithril-lynx component for the devicon "logstash-original" icon. */
const DevLogstashOriginal = lynxIcon(`<path fill="#00bfb3" d="M72 128h44V80H72Zm0 0"/>
    <path fill="#fec514" d="M12 0H8v80h52V48C60 21.488 38.508 0 12 0"/>
    <path fill="#343741" d="M8 80c0 26.508 21.492 48 48 48h4V80Zm0 0"/>`, (size) => ({ ..._attrs(size) }), 128)

export default DevLogstashOriginal
