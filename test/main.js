import m from 'mithril'
import {
  DevJavascriptOriginal,
  DevTypescriptOriginal,
  DevReactOriginal,
  DevVuejsOriginal,
  DevPythonOriginal,
  DevRustOriginal,
  DevGitOriginal,
  DevDockerOriginal,
  DevNodejsOriginal,
  DevLinuxOriginal,
} from '/index.js'

const icons = [
  { component: DevJavascriptOriginal, label: 'javascript-original' },
  { component: DevTypescriptOriginal, label: 'typescript-original' },
  { component: DevReactOriginal,      label: 'react-original'      },
  { component: DevVuejsOriginal,      label: 'vuejs-original'      },
  { component: DevPythonOriginal,     label: 'python-original'     },
  { component: DevRustOriginal,       label: 'rust-original'       },
  { component: DevGitOriginal,        label: 'git-original'        },
  { component: DevDockerOriginal,     label: 'docker-original'     },
  { component: DevNodejsOriginal,     label: 'nodejs-original'     },
  { component: DevLinuxOriginal,      label: 'linux-original'      },
]

const sizes = [32, 64, 96, 128]

const App = {
  view: () => m('.container', [
    sizes.map(size =>
      m('.section', [
        m('h2', `size = ${size}`),
        m('.row', icons.map(({ component, label }) =>
          m('.icon-item', [
            m(component, { size }),
            m('span', label),
          ])
        ))
      ])
    )
  ])
}

m.mount(document.getElementById('app'), App)
