import { defineConfig } from 'vite';
import {resolve,dirname} from 'node:path';
import { fileURLToPath } from 'node:url';
const __dirname = dirname(fileURLToPath(import.meta.url))
const test = () => {
    return {
        name: 'test',
        transform(serv) {
            // return console.log(serv)
        }
    }
}
export default defineConfig({
    appType: 'mpa',
    plugins: [
test(),
{
    configureServer(server) {
        // console.log(server)
        server.ws.on('connection', () => {
          server.ws.send('my:greetings', { msg: 'hello' })
        }),
                server.ws.on('my:from-client', (data, client) => {
        console.log('Message from client:', data.msg)})
    }
}
    ],
build: {
    rollupOptions: {
        input: {
            main: resolve(__dirname, 'index.html'),
            nested: resolve(__dirname, 'nested/index.html')
        }
    }
}
})