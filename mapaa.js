import fs from 'fs'
import path from 'path'

try {
  const pkgPath  = path.resolve(process.cwd(), 'package.json')
  const infoPath = path.resolve(process.cwd(), 'info.txt')

  const contenidoStr = await fs.promises.readFile(pkgPath, 'utf-8')

  let contenidoObj
  try {
    contenidoObj = JSON.parse(contenidoStr)
  } catch (errParse) {
    throw new Error(`Error en parseo JSON (async/await): ${errParse.message}`)
  }

  const { size } = await fs.promises.stat(pkgPath)

  const info = { contenidoStr, contenidoObj, size }
  console.log(info)

  await fs.promises.writeFile(infoPath, JSON.stringify(info, null, '\t'), { encoding: 'utf-8' })
} catch (error) {
  console.error(`Error (async/await): ${error.message}`)
}
