import { useCallback, useEffect, useState } from 'react'
import Cropper from 'react-easy-crop'
import './AvatarCropper.css'

const OUTPUT_SIZE = 512 // server resizes to 256; 512 keeps it sharp

/** Draw the chosen square of the image onto a canvas and return it as a PNG Blob. */
async function cropToBlob(imageSrc, area) {
  const image = await new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = imageSrc
  })
  const canvas = document.createElement('canvas')
  canvas.width = OUTPUT_SIZE
  canvas.height = OUTPUT_SIZE
  canvas.getContext('2d').drawImage(
    image,
    area.x, area.y, area.width, area.height,
    0, 0, OUTPUT_SIZE, OUTPUT_SIZE,
  )
  return new Promise((resolve) => canvas.toBlob(resolve, 'image/png'))
}

/**
 * Modal crop tool: drag to position, slider (or pinch/scroll) to zoom.
 * Calls onSave(blob) with a square PNG, or onCancel().
 */
export default function AvatarCropper({ imageSrc, onSave, onCancel, saving }) {
  const [crop, setCrop] = useState({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)
  const [area, setArea] = useState(null)

  const handleComplete = useCallback((_, pixels) => setArea(pixels), [])

  // Escape closes the dialog.
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape' && !saving) onCancel() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onCancel, saving])

  async function handleSave() {
    if (!area) return
    onSave(await cropToBlob(imageSrc, area))
  }

  return (
    <div className="cropper-backdrop">
      <div className="cropper-dialog" role="dialog" aria-modal="true" aria-labelledby="cropper-title">
        <h2 id="cropper-title">Position your photo</h2>
        <p className="cropper-hint">Drag to move. Use the slider to zoom.</p>

        <div className="cropper-stage">
          <Cropper
            image={imageSrc}
            crop={crop}
            zoom={zoom}
            aspect={1}
            cropShape="round"
            showGrid={false}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={handleComplete}
          />
        </div>

        <label className="cropper-zoom">
          <span>Zoom</span>
          <input
            type="range"
            min={1}
            max={3}
            step={0.01}
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
          />
        </label>

        <div className="cropper-actions">
          <button type="button" className="btn btn--outline" onClick={onCancel} disabled={saving}>
            Cancel
          </button>
          <button type="button" className="btn btn--primary" onClick={handleSave} disabled={saving || !area}>
            {saving ? 'Saving…' : 'Save photo'}
          </button>
        </div>
      </div>
    </div>
  )
}
