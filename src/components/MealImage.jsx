import { useState } from 'react';
import { photoFor, emojiFor } from '../lib/images';

/** Food photo with a graceful illustrated fallback if the image can't load. */
export default function MealImage({ meal, src, alt, className = '' }) {
  const [failed, setFailed] = useState(false);
  const url = src || photoFor(meal);
  if (failed || !url) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-mint to-leaf-100 ${className}`} role="img" aria-label={alt || meal?.name}>
        <span className="text-5xl">{emojiFor(meal)}</span>
      </div>
    );
  }
  return <img src={url} alt={alt || meal?.name || ''} loading="lazy" onError={() => setFailed(true)} className={`object-cover ${className}`} />;
}
