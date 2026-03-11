const teamModel = require('../models/footballteam');

exports.createTeam = async (req,res) => {
    try {
        const {teamName, coachName } = req.body;

        const newTeam = {
            teamName,
            coachName
        };

        const team = await teamModel.create(newTeam)
        res.status(201).json({
            message: "Team created successfully",
            data: team
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};


exports.getAllTeams = async (req, res) =>{
    try{

        const teams = await  teamModel.findAll();
        res.status(200).json({
            message: `All teams found and the Total is: ${teams.length}`,
            data: teams
        })
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getOneTeam = async (req,res) => {
    try{

        const {id} = req.params;
        const team = await teamModel.findBypk(id);
        if(!team){
            return res.status(404).json({
                message: "Team not found"
            })
        }

        res.status(200).json({
            message: `Team with the id ${id} found`,
            data: team
        });

    } catch (error) {
        res.status(500).json({
            message: error
        })
    }
}