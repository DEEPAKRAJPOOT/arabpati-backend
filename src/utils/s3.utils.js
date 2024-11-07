export const s3FetchAndDelete = async (s3Bucket, bucketName, prefix) => {
  const params = {
    Bucket: bucketName,
    Prefix: prefix
  }

  const listedObjects = await s3Bucket.listObjectsV2(params).promise()
  if (listedObjects.Contents.length === 0) {
    return
  }

  const deleteParams = {
    Bucket: bucketName,
    Delete: { Objects: [] }
  }

  listedObjects.Contents.forEach(({ Key }) => {
    deleteParams.Delete.Objects.push({ Key })
  })

  await s3Bucket.deleteObjects(deleteParams).promise()

  if (listedObjects.IsTruncated) {
    await s3FetchAndDelete(s3Bucket, bucketName, prefix)
  }
}

export const s3FileUpload = (s3Bucket, path, stream) => {
  const config = {
    Key: path,
    Body: '',
    ACL: 'public-read'
  }
  // stream.on('error', (error) => console.error(error))
  config.Body = stream.buffer

  return new Promise((resolve, reject) => {
    s3Bucket.upload(config, (err, result) => {
      if (err) {
        reject(err)
      } else {
        resolve(result)
      }
    })
  })
}
