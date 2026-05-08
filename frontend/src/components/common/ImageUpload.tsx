import { useState } from 'react';
import { Button, message, Upload } from 'antd';
import { UploadOutlined, CloseOutlined } from '@ant-design/icons';
import { uploadMedia } from '../../api/media';

interface ImageUploadProps {
  value?: string | null;
  onChange?: (url: string | null) => void;
  label?: string;
}

export function ImageUpload({ value, onChange, label = '上传图片' }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (file: File) => {
    setUploading(true);
    try {
      const media = await uploadMedia(file);
      onChange?.(media.url);
      message.success('图片上传成功');
    } catch {
      message.error('图片上传失败');
    } finally {
      setUploading(false);
    }
    return false;
  };

  return (
    <div className="flex items-start gap-4">
      <Upload
        showUploadList={false}
        beforeUpload={(file) => handleUpload(file)}
        accept="image/*"
        disabled={uploading}
      >
        <Button icon={<UploadOutlined />} loading={uploading}>
          {label}
        </Button>
      </Upload>
      {value && (
        <div className="relative inline-block" style={{ width: 120 }}>
          <img
            src={value}
            alt="preview"
            className="block w-full rounded-lg object-cover"
            style={{ maxHeight: 120 }}
          />
          <button
            type="button"
            onClick={() => onChange?.(null)}
            className="absolute -right-2 -top-2 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border-0 bg-red-500 text-white text-xs shadow hover:bg-red-600 focus:outline-none"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}
