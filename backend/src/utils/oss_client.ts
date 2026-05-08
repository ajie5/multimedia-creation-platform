import OSS from 'ali-oss';
import { env } from '../config/env';

let client: OSS | null = null;

export function getOSSClient(): OSS {
  if (!client) {
    client = new OSS({
      region: env.oss.region,
      accessKeyId: env.oss.accessKeyId,
      accessKeySecret: env.oss.accessKeySecret,
      bucket: env.oss.bucket,
      endpoint: env.oss.endpoint
    });
  }
  return client;
}

export async function uploadToOSS(remotePath: string, buffer: Buffer): Promise<string> {
  const result = await getOSSClient().put(remotePath, buffer, { headers: { 'x-oss-object-acl': 'public-read' } });
  return result.url;
}

export async function deleteFromOSS(remotePath: string): Promise<void> {
  try {
    await getOSSClient().delete(remotePath);
  } catch {
    // 忽略删除不存在的文件
  }
}
