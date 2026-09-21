import _attrs from '../default_attrs.js'
import { lynxIcon } from '../lynx_svg.js'

/** Mithril-lynx component for the devicon "aframe-plain" icon. */
const DevAframePlain = lynxIcon(`<path fill="#ee295f" d="M0 0v128h128V0H0zm57.016 16.002H67.47l31.787 95.5h-8.783l-8.366-26.07H41.96l-8.365 26.07H25.09l31.926-95.5zm5.158 6.832L44.189 78.32h35.69L62.174 22.834z"/>`, (size) => ({ ..._attrs(size) }), 128)

export default DevAframePlain
