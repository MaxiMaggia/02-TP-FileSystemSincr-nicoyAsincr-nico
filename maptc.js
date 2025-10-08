import fs from 'fs'
import path from 'path'

const pkgPath  = path.resolve(process.cwd(), 'package.json')
const infoPath = path.resolve(process.cwd(), 'info.txt')

fs.promises.readFile(pkgPath, 'utf-8')
  .then(contenidoStr => {
    let contenidoObj
    try {
      contenidoObj = JSON.parse(contenidoStr)
    } catch (errParse) {
      throw new Error(`Error en parseo JSON (promises): ${errParse.message}`)
    }
    return Promise.all([ Promise.resolve(contenidoStr), Promise.resolve(contenidoObj), fs.promises.stat(pkgPath) ])
  })
  .then(([contenidoStr, contenidoObj, stats]) => {
    const info = { contenidoStr, contenidoObj, size: stats.size }
    console.log(info)
    return fs.promises.writeFile(infoPath, JSON.stringify(info, null, '\t'), { encoding: 'utf-8' })
  })
  .catch(error => {
    console.error(`Error (promises then/catch): ${error.message}`)
  })
