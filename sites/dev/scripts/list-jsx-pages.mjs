import { glob } from 'glob'
const jsx = await glob('./pages/**/*.jsx')
console.log(jsx)
