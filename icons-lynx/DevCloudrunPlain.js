import _attrs from '../default_attrs.js'
import { lynxIcon } from '../lynx_svg.js'

/** Mithril-lynx component for the devicon "cloudrun-plain" icon. */
const DevCloudrunPlain = lynxIcon(`<path fill="#4285f4" d="m0 0 16.695 63.967L0 128l22.332-10.717 16.625-53.316L22.332 10.65Zm38.957 0 22.26 63.967L38.957 128 128 63.967Z"/>`, (size) => ({ ..._attrs(size) }), 128)

export default DevCloudrunPlain
