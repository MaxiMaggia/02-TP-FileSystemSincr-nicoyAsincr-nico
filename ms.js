import fs from 'fs'
import path from 'path'

try {
  const pkgPath  = path.resolve(process.cwd(), 'package.json')
  const infoPath = path.resolve(process.cwd(), 'info.txt')

  const contenidoStr = fs.readFileSync(pkgPath, 'utf-8')

  const contenidoObj = JSON.parse(contenidoStr)

  const { size } = fs.statSync(pkgPath)

  const info = { contenidoStr, contenidoObj, size }

  console.log(info)

  fs.writeFileSync(infoPath, JSON.stringify(info, null, '\t'), { encoding: 'utf-8' })
} catch (error) {
  console.error(`Error (sincrónico): ${error.message}`)
}
