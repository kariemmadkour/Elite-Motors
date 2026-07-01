const ASPECT_MAP = {
  '16:9': 16 / 9,
  '21:9': 21 / 9,
  '4:3': 4 / 3,
}

const FORMAT_MIME = {
  'Transparent PNG': ['image/png'],
  WebP: ['image/webp'],
}

function readImageDimensions(dataUrl) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve({ width: img.naturalWidth, height: img.naturalHeight })
    img.onerror = reject
    img.src = dataUrl
  })
}

export async function validateAsset(file, rule) {
  const warnings = []
  const sizeKb = file.size / 1024

  const allowedMimes = FORMAT_MIME[rule.format] || []
  if (allowedMimes.length && !allowedMimes.includes(file.type)) {
    warnings.push(`Wrong format: expected ${rule.format}, got ${file.type || 'unknown'}.`)
  }

  if (sizeKb > rule.maxKb) {
    warnings.push(`File is ${sizeKb.toFixed(0)}KB — exceeds the ${rule.maxKb}KB limit. Re-export as optimized WebP/PNG.`)
  }

  const dataUrl = await new Promise((resolve) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.readAsDataURL(file)
  })

  try {
    const { width, height } = await readImageDimensions(dataUrl)
    const actualRatio = width / height
    const targetRatio = ASPECT_MAP[rule.aspect]
    if (targetRatio) {
      const deviation = Math.abs(actualRatio - targetRatio) / targetRatio
      if (deviation > 0.08) {
        warnings.push(`Aspect ratio off: expected ${rule.aspect}, image is ~${actualRatio.toFixed(2)}:1.`)
      }
    }
  } catch {
    warnings.push('Could not read image dimensions — file may be corrupt.')
  }

  return { valid: warnings.length === 0, warnings, dataUrl }
}
