const ImageKit = require('@imagekit/nodejs').default;

const client = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
});

const uploadFile = async ({ buffer, filename, folder = '' }) => {
  try {
    // Note: imagekit expects 'fileName', 'file', and 'folder'
    // But ensure 'client' is an instance of ImageKit, not the imported module itself!
    const file = await client.files.upload({
      file: buffer, // This can be a Buffer, base64 string, or file url
      fileName: filename,
      folder: folder,
    });

    return file;
  } catch (error) {
    console.error('ImageKit Upload Error:', error);
    throw error;
  }
};

module.exports = { uploadFile };
