import fs from 'fs'
import path from 'path'

const pkgPath  = path.resolve(process.cwd(), 'package.json')
const infoPath = path.resolve(process.cwd(), 'info.txt')

fs.readFile(pkgPath, 'utf-8', (errRead, contenidoStr) => {
  if (errRead) {
    console.error(`Error en lectura (callbacks): ${errRead.message}`)
    return
  }

  let contenidoObj
  try {
    contenidoObj = JSON.parse(contenidoStr)
  } catch (errParse) {
    console.error(`Error en parseo JSON (callbacks): ${errParse.message}`)
    return
  }

  fs.stat(pkgPath, (errStat, stats) => {
    if (errStat) {
      console.error(`Error en stat (callbacks): ${errStat.message}`)
      return
    }

    const info = { contenidoStr, contenidoObj, size: stats.size }
    console.log(info)

    fs.writeFile(infoPath, JSON.stringify(info, null, '\t'), { encoding: 'utf-8' }, (errWrite) => {
      if (errWrite) {
        console.error(`Error en escritura (callbacks): ${errWrite.message}`)
        return
      }
    })
  })
})
