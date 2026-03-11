const { Sequelize, DataTypes, Model } = require('sequelize');
const sequelize = require('../database/database');
const footballteam = require('./footballteam');

class football_player extends Model {}

football_player.init(
  {
     id: {
        allowNull: false,
        primaryKey: true,
        type: Sequelize.UUID,
        defaultValue: DataTypes.UUIDV4
      },
      playerName: {
        type: Sequelize.STRING,
        allowNull: false
      },
      age: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      position: {
        allowNull: false,
        type: Sequelize.STRING
      },
          teamid: {
            type: Sequelize.UUID,
            allowNull: false,
            references: {
              model: 'football_teams',
              key: 'id'
            },
            onDelete: "CASCADE",
            onUpdate: "CASCADE"
          },
          createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },

      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }

  },
  {
    // Other model options go here
    sequelize, // We need to pass the connection instance
    modelName: 'football_player', // We need to choose the model name
  },
);

// football_player.belongsTo(footballteam,{
//   foreignKey: 'teamid',
//   as: 'team'
// })

// footballteam.hasMany(football_player,)

// module.exports = football_player;
// // the defined model is the class itself
// console.log(football_player === sequelize.models.football_player); // true