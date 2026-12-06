// The header of this site: its place in the kit menu, its glyph and name,
// its links (at most five; bb-keep stays on a phone), and the close sites.
// "active" is a pattern of the path that marks a link as the current one.
export default {
  here: 'https://beetlebug.org/tile57-opencpn-plugin/',
  glyph: 'oc',
  name: 'tile57 for OpenCPN',
  links: [
    {to: '/getting-started', label: 'Getting started', active: '^/tile57-opencpn-plugin/getting-started'},
    {to: '/building', label: 'Building', active: '^/tile57-opencpn-plugin/building'},
    {href: 'https://github.com/beetlebugorg/tile57-opencpn-plugin', label: 'GitHub', keep: true},
  ],
  sibs: [
    {href: 'https://beetlebug.org/tile57/', label: 'tile57'},
    {href: 'https://beetlebug.org/lookout-marine/', label: 'lookout marine'},
  ],
};
