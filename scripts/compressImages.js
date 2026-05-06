const path = require('path')
const fs = require('fs').promises

const sharp = require('sharp')

const inputDirs = ['./public/img', './src/assets/img']

// 递归查找文件
async function findFiles(dir, fileTypes) {
  let files = []
  const entries = await fs.readdir(dir, { withFileTypes: true })

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      files = files.concat(await findFiles(fullPath, fileTypes))
    } else if (fileTypes.some((type) => entry.name.toLowerCase().endsWith(type))) {
      files.push(fullPath)
    }
  }

  return files
}

// 压缩图片函数
async function compressImages(inputDir) {
  try {
    const files = await findFiles(inputDir, ['.jpg', '.jpeg', '.png'])

    for (const file of files) {
      const ext = path.extname(file).toLowerCase()
      const outputPath = file.replace(ext, `_compressed${ext}`)

      try {
        const originalStats = await fs.stat(file)
        const originalSize = originalStats.size

        let sharpInstance = sharp(file)

        // 根据文件类型选择压缩方法
        switch (ext) {
          case '.jpg':
          case '.jpeg':
            sharpInstance = sharpInstance.jpeg({ quality: 80 })
            break
          case '.png':
            sharpInstance = sharpInstance.png({ quality: 80 })
            break
          case '.webp':
            sharpInstance = sharpInstance.webp({ lossless: true })
            break
        }

        const info = await sharpInstance.toFile(outputPath)

        const compressionRatio = (((originalSize - info.size) / originalSize) * 100).toFixed(2)

        console.log(`Compressed ${file}`)
        console.log(`Original size: ${originalSize} bytes`)
        console.log(`Compressed size: ${info.size} bytes`)
        console.log(`Compression ratio: ${compressionRatio}%`)

        // 替换原始文件
        await fs.unlink(file)
        await fs.rename(outputPath, file)
        console.log(`Replaced original file: ${file}`)
        console.log('-------------------')
      } catch (err) {
        console.error(`Error processing ${file}:`, err)
      }
    }
  } catch (err) {
    console.error('Error finding files:', err)
  }
}

// 处理所有指定的目录
async function main() {
  for (const inputDir of inputDirs) {
    await compressImages(inputDir)
  }
}

main().catch(console.error)
