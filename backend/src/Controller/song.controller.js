const id3 = require('node-id3');
const storageService = require('../Services/storage.service');
const songModel = require('../model/song.model');

const updolesong = async (req, res) => {
  try {
    const songBuffer = req.file?.buffer;
    const { mood } = req.body;

  const user=req.user

    if (!songBuffer) {
      return res.status(400).json({ message: 'Song file is required' });
    }

    const tags = id3.read(songBuffer) || {};
    const songTitle = tags.title || `song_${Date.now()}`;

    const audioBase64 = songBuffer.toString('base64');

    const hasImage = tags.image && tags.image.imageBuffer;
    const posterBase64 = hasImage ? tags.image.imageBuffer.toString('base64') : null;

    console.log('Parallel upload started using your destructuring method...');

    const [songFile, posterFile] = await Promise.all([
      storageService.uploadFile({
        buffer: audioBase64,
        filename: songTitle + '.mp3',
        folder: '/cohort-2/moodify/songs',
      }),

      hasImage
        ? storageService.uploadFile({
            buffer: posterBase64,
            filename: songTitle + '.jpeg',
            folder: '/cohort-2/moodify/posters',
          })
        : Promise.resolve(null),
    ]);

    const posterUrl = posterFile ? posterFile.url : '';

    console.log('Uploads done! Saving to Database...');

    const song = await songModel.create({
      title: tags.title || 'Untitled',
      url: songFile.url,
      posterUrl: posterUrl,
      mood,
    });

    return res.status(201).json({
      message: 'Song created successfully',
      song,
    });
  } catch (error) {
    console.error('Error in updolesong:', error);
    return res.status(500).json({
      message: 'Upload failed',
      error: error.message,
    });
  }
};


const getssong=async(req,res)=>{
  const user = req.user;

  const { mood } = req.query;


  



  const song= await songModel.find({mood})


  console.log(song);
  



  res.status(201).json({
    message: 'Song  successfully get',
    song,
  });



}

module.exports = { updolesong, getssong };
