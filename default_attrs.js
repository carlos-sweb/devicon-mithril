/**
 * Returns default SVG attributes for a devicon component.
 * @param {number} size - Width and height in pixels (default 128)
 * @returns {object} SVG attribute object
 */
export default function(size = 128) {
  return {
    xmlns: 'http://www.w3.org/2000/svg',
    viewBox: '0 0 128 128',
    width: size,
    height: size,
  }
}
