import { useEffect, useState } from 'react';

export function useCoverPreview(file, fallback = '') {
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (!(file instanceof File)) return;
    const reader = new FileReader();
    reader.onload = () => setPreview({ file, url: reader.result });
    reader.readAsDataURL(file);
    return () => {
      reader.onload = null;
      if (reader.readyState === FileReader.LOADING) reader.abort();
    };
  }, [file]);

  return preview && preview.file === file ? preview.url : fallback;
}
