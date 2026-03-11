const express = require('express');
const { createTeam, getAllTeams, getOneTeam,} =  require('../controllers/teamController' );

const router = express.Router();

router.post('/create-team', createTeam);


router.get('/all-team', getAllTeams);

router.get('/one-team/:id', getOneTeam);

module.exports = router