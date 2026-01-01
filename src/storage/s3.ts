import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
  ListObjectsV2Command
} from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'

const s3Client = new S3Client({
  region: process.env.AWS_REGION || 'us-east-1',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || ''
  }
})

const BUCKET_NAME = process.env.AWS_BUCKET_NAME || ''

export interface UploadOptions {
  key: string
  body: Buffer | string
  contentType?: string
  metadata?: Record<string, string>
}

/**
 * Upload file to S3
 */
export const upload = async (options: UploadOptions) => {
  const command = new PutObjectCommand({
    Bucket: BUCKET_NAME,
    Key: options.key,
    Body: options.body,
    ContentType: options.contentType,
    Metadata: options.metadata
  })

  await s3Client.send(command)

  return {
    key: options.key,
    bucket: BUCKET_NAME,
    url: `https://${BUCKET_NAME}.s3.amazonaws.com/${options.key}`
  }
}

/**
 * Get file from S3
 */
export const get = async (key: string) => {
  const command = new GetObjectCommand({
    Bucket: BUCKET_NAME,
    Key: key
  })

  const response = await s3Client.send(command)
  return response.Body
}

/**
 * Delete file from S3
 */
export const remove = async (key: string) => {
  const command = new DeleteObjectCommand({
    Bucket: BUCKET_NAME,
    Key: key
  })

  await s3Client.send(command)
}

/**
 * List files in S3
 */
export const list = async (prefix?: string) => {
  const command = new ListObjectsV2Command({
    Bucket: BUCKET_NAME,
    Prefix: prefix
  })

  const response = await s3Client.send(command)
  return response.Contents || []
}

/**
 * Generate presigned URL for temporary access
 */
export const getPresignedUrl = async (
  key: string,
  expiresIn: number = 3600
) => {
  const command = new GetObjectCommand({
    Bucket: BUCKET_NAME,
    Key: key
  })

  return getSignedUrl(s3Client, command, { expiresIn })
}

/**
 * Generate presigned upload URL
 */
export const getPresignedUploadUrl = async (
  key: string,
  contentType?: string,
  expiresIn: number = 3600
) => {
  const command = new PutObjectCommand({
    Bucket: BUCKET_NAME,
    Key: key,
    ContentType: contentType
  })

  return getSignedUrl(s3Client, command, { expiresIn })
}