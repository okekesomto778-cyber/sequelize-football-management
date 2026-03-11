const express = require('express');
const { createplayer, getAllplayers, getOneplayer } = require('../controllers/playerController');


const router = express.Router();

router.post('/ createPlayer', createplayer);

router.get('/one-player/:id', getOneplayer);

router.get('/all-players', getAllplayers);

module.exports = router;