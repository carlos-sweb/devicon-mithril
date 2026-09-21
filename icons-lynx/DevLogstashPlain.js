import _attrs from '../default_attrs.js'
import { lynxIcon } from '../lynx_svg.js'

/** Mithril-lynx component for the devicon "logstash-plain" icon. */
const DevLogstashPlain = lynxIcon(`<path fill="#fec514" d="M8 0v80c0 26.508 21.492 48 48 48h4V48C60 21.488 38.508 0 12 0Zm64 80v48h44V80Zm0 0"/>`, (size) => ({ ..._attrs(size) }), 128)

export default DevLogstashPlain
