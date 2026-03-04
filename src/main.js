import '../a.js'
// import styles from './assets/main.css?inline'
import './assets/main.css'
import data from '../test.json'

console.log(data)
// console.log(styles)
const modules = import.meta.glob('./10/*.js')
Object.values(modules).forEach((module) => module().then((data) => console.log(data)))
console.log(modules)
function l(s) {return s}

if (import.meta.hot) {
  import.meta.hot.on('my:greetings', (data) => {
    console.log(data.msg) // hello
  })
  import.meta.hot.send('my:from-client', { msg: 'Hey!' })
  import.meta.hot.prune((data) => console.log(data))
}
