const  playerModel = require('../models/football_player');
const footballteam = require('../models/footballteam');


exports.createplayer = async (req,res) => {

    try {
        const {playerName, position, teamid, age} = req.body;
        const createdPlayer = await player.create({
            playerName,
            position,
            age,
            teamid
        });
        const player = await playerModel.create(playerData); 
        res.status(201).json(createdPlayer);
    } catch (error) {
        res.status(400).json({ error: error.message });

    }
};


exports.getAllplayers = async (req , res) => {

    try {
        const players = await playerModel.findAll({});
        res.status(200).json({
            message: `All players found and the Total is: ${players.length}`,
            data: players
        })
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


exports.getOneplayer = async (req,res) => {

    try {
        const {id} = req. params;
        const player = await playerModel.findByPk(id);
        if(!player){
            return res.status(404).json({
                message: "Player not found"
            })
        }
        res.status(200).json({
            message: `Player with the id ${id} found`,
            data: player
        });
    } catch (error) {
        res.status(500).json({
            message: error
        })
    }
}