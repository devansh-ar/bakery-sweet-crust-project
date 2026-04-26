'use client'

import { useState } from 'react'

export default function ImageUpload({ currentUrl, onUpload }) {
  const [uploading, setUploading] = useState(false)

  const handleUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    try {
      const formData = new FormData()
      formData.append('file', file)

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      if (!res.ok) throw new Error('Upload failed')

      const { url } = await res.json()
      onUpload(url)
    } catch (err) {
      alert('Failed to upload image: ' + err.message)
    } finally {
      setUploading(false)
    }
  }

  return (
    <div>
      {currentUrl && (
        <img
          src={currentUrl}
          alt="Product preview"
          className="w-32 h-32 object-cover rounded-lg mb-2"
        />
      )}
      <input
        type="file"
        accept="image/*"
        onChange={handleUpload}
        disabled={uploading}
        className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-amber-50 file:text-amber-700 hover:file:bg-amber-100"
      />
      {uploading && <p className="text-sm text-gray-500 mt-1">Uploading...</p>}
    </div>
  )
}
