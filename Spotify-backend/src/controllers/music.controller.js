const musicModel = require('../models/music.model');
const albumModel = require('../models/album.model');
const uploadFile = require('../services/storage.service');
const jwt = require('jsonwebtoken');

async function createMusic(req, res) {

    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            message: "Invalid Credentials"
        });
    }

    try {

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (decoded.role === 'user') {
            return res.status(403).json({
                message: "You don't have access to create music"
            });
        }

        const { title } = req.body;

        if (!req.file) {
            return res.status(400).json({
                message: "Music file is required"
            });
        }

        const result = await uploadFile(
            req.file.buffer.toString("base64")
        );

        const music = await musicModel.create({
            uri: result.url,
            title,
            artist: decoded.id
        });

        return res.status(201).json({
            message: "Music uploaded successfully",
            music
        });

    } catch (err) {
        console.log(err);

        return res.status(500).json({
            message: err.message
        });
    }
}

async function createAlbum(req, res) {

    const token = req.cookies.token

    if(!token){
        return res.status(401).json({message:"Unauthorized"})
    }

    try{

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (decoded.role === 'user') {
            return res.status(403).json({
                message: "You don't have access to create album"
            });
        }

        const {title, musics} = req.body;

        const album = await albumModel.create({
            title,
            artist: decoded.id,
            musics: musics
        })

        return res.status(201).json({
            message:"album created successfully",
            album:{
                id: album._id,
                title: album.title,
                artist: album.artist,
                music: album.musics,
            }
        })

    }catch(err) {
        return res.status(401).json({message:"forbidden error"})
    }
}

async function getAllMusics(req,res){

    const musics = await musicModel.find()

    res.status(200).json({
        message: "Musics fetched successfully",
        musics: musics,
    })
}

async function getAllAlbums(req, res){

    const albums = await albumModel.find().select("title artist").populate("artist","username email" )

    res.status(200).json({message: "albums fetched successfully",
        albums: albums
    })
}

async function getAlbumById(req, res) {

    const albumId = req.params.albumId;

    const album = await albumModel.findById(albumId).populate("artist", "username email");

    return res.status(200).json({
        message: "albums fetched successfully",
        album: album,
    })
}
module.exports = { createMusic, createAlbum, getAllMusics, getAllAlbums, getAlbumById };