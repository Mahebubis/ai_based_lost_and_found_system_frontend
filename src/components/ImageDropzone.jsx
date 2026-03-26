import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { ImagePlus, X } from 'lucide-react';

export default function ImageDropzone({ value, onChange, label = 'Upload Image' }) {
  const onDrop = useCallback(files => {
    if (files[0]) onChange(files[0]);
  }, [onChange]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpg','.jpeg','.png','.gif','.webp'] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024
  });

  return (
    <div>
      {value ? (
        <div style={{ position: 'relative', display: 'inline-block' }}>
          <img
            src={URL.createObjectURL(value)}
            alt="preview"
            style={{ width: '100%', maxHeight: 220, objectFit: 'cover', borderRadius: 'var(--radius)', border: '2px solid var(--blue-light)' }}
          />
          <button
            type="button"
            onClick={() => onChange(null)}
            style={{
              position: 'absolute', top: 8, right: 8,
              width: 28, height: 28, borderRadius: '50%',
              background: 'var(--red)', color: 'white',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: 'none', cursor: 'pointer'
            }}
          >
            <X size={14} />
          </button>
          <div style={{ marginTop: 6, fontSize: '.78rem', color: 'var(--gray-500)' }}>
            {value.name} ({(value.size / 1024).toFixed(1)} KB)
          </div>
        </div>
      ) : (
        <div className={`dropzone ${isDragActive ? 'active' : ''}`} {...getRootProps()}>
          <input {...getInputProps()} />
          <ImagePlus size={36} color="var(--gray-400)" style={{ marginBottom: 10 }} />
          <p style={{ color: 'var(--gray-500)', fontWeight: 500, marginBottom: 4 }}>
            {isDragActive ? 'Drop image here...' : label}
          </p>
          <p style={{ fontSize: '.78rem', color: 'var(--gray-400)' }}>
            Drag & drop or click to browse (JPG, PNG, GIF, WEBP — max 5MB)
          </p>
        </div>
      )}
    </div>
  );
}
