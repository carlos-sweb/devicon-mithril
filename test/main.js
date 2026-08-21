import m from 'mithril'
import { DevMithrilOriginal } from './../index.js'

const App = {
  view: () => m(DevMithrilOriginal, { size: 128 })
}

m.mount(document.getElementById('app'), App)
