import { Image } from 'antd';
import { MediaFile } from '../../api/media';

interface Props {
  media: MediaFile[];
}

export function MediaGallery({ media }: Props) {
  if (media.length === 0) {
    return null;
  }

  const images = media.filter((m) => m.type === 'image');
  const videos = media.filter((m) => m.type === 'video');

  return (
    <div className="space-y-6">
      {images.length > 0 && (
        <div>
          <h3 className="mb-3 text-lg font-bold text-title">图片</h3>
          <Image.PreviewGroup>
            <div className="grid gap-3 grid-cols-2 sm:grid-cols-3">
              {images.map((img) => (
                <Image key={img.id} src={img.url} alt={img.filename} className="rounded-2xl object-cover aspect-square" />
              ))}
            </div>
          </Image.PreviewGroup>
        </div>
      )}
      {videos.length > 0 && (
        <div>
          <h3 className="mb-3 text-lg font-bold text-title">视频</h3>
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
            {videos.map((vid) => (
              <video key={vid.id} src={vid.url} controls className="w-full rounded-2xl" preload="metadata" />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
