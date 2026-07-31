var genericHarvester = require("generic.Harvester"); // Game.spawns['Spawn'].spawnCreep([WORK,CARRY,MOVE], "Newbotty", {memory: {role: 'genericHarvester'}});
var genericBuilder = require("generic.Builder"); // Game.spawns['Spawn'].spawnCreep([WORK,CARRY,MOVE], "Newbotty", {memory: {role: 'genericBuilder', building: false}});
var genericRepairer = require("generic.Repairer"); // Game.spawns['Spawn'].spawnCreep([WORK,CARRY,MOVE], "Newbotty", {memory: {role: 'genericRepairer', repairing: false}});
var genericUpgrader = require("generic.Upgrader"); // Game.spawns['Spawn'].spawnCreep([WORK,CARRY,MOVE], "Newbotty", {memory: {role: 'genericUpgrading', upgrading: false}});
var genericHauler = require("generic.Hauler"); // Game.spawns['Spawn'].spawnCreep([WORK,CARRY,MOVE], "Newbotty", {memory: {role: 'genericHauling'});

var names = ["Franco", "Barbi", "Il Bambino", "Leland", "Coyle", "Gooseberry", "Arora", "Otto", "Kress"]

module.exports.loop = function () {
    
    for(var name in Memory.creeps) {
        if(!Game.creeps[name]) {
            delete Memory.creeps[name];
        }
    }
    
    var genericBuilderCreeps = _.filter(Game.creeps, (creep) => creep.memory.role == "genericBuilder");
    var genericHarvesterCreeps = _.filter(Game.creeps, (creep) => creep.memory.role == "genericHarvester");
    var genericRepairerCreeps = _.filter(Game.creeps, (creep) => creep.memory.role == "genericRepairer");
    var genericUpgraderCreeps = _.filter(Game.creeps, (creep) => creep.memory.role == "genericUpgrader");
    var genericHaulerCreeps = _.filter(Game.creeps, (creep) => creep.memory.role == "genericHauler");

    function nameConstructor(type) {
        var newNames = _.filter(names, (name) => !Game.creeps[type + " " + name])
        var name = (type + " " + newNames[Math.floor(Math.random() * newNames.length)])
        return name;
    } 

    if (genericHarvesterCreeps.length < 2) {
        var botName = nameConstructor("Harvester");
        Game.spawns['Spawn'].spawnCreep([WORK, WORK, WORK, WORK ,CARRY, MOVE ,MOVE], botName, {memory: {role: 'genericHarvester', idle: false}});;
    }

    if (genericHaulerCreeps.length < 1) {
        var botName = nameConstructor("Hauler");
        Game.spawns['Spawn'].spawnCreep([WORK, WORK ,CARRY, CARRY, CARRY, CARRY ,MOVE, MOVE], botName, {memory: {role: 'genericHauler', hauling: false, idle: false}});;
    }
    
    if (genericBuilderCreeps.length < 1) {
        var botName = nameConstructor("Builder");
        Game.spawns['Spawn'].spawnCreep([WORK, WORK , WORK,CARRY, CARRY, CARRY,MOVE, MOVE], botName, {memory: {role: 'genericBuilder', building: false , repairing: false, upgrading: false, idle: false}});;
    }
    
    if (genericRepairerCreeps.length < 1) {
        var botName = nameConstructor("Repairer");
        Game.spawns['Spawn'].spawnCreep([WORK, WORK, WORK, CARRY, CARRY, CARRY,MOVE, MOVE], botName, {memory: {role: 'genericRepairer', building: false , repairing: false, upgrading: false, idle: false}});;
    }

    if (genericUpgraderCreeps.length < 1) {
        var botName = nameConstructor("Upgrader");
        Game.spawns['Spawn'].spawnCreep([WORK, WORK, WORK ,CARRY, CARRY, CARRY ,MOVE, MOVE], botName, {memory: {role: 'genericUpgrader', building: false , repairing: false, upgrading: false,idle: false}});;
    }
    
    for (var name in Game.creeps) {
        var creep = Game.creeps[name];
        if (creep.memory.role == 'genericHarvester') {
            genericHarvester.run(creep);   
        }
        if (creep.memory.role == 'genericBuilder') {
            genericBuilder.run(creep)
        }
        if (creep.memory.role == 'genericRepairer') {
            genericRepairer.run(creep)
        }
        if (creep.memory.role == 'genericUpgrader') {
            genericUpgrader.run(creep)
        }
        if (creep.memory.role == 'genericHauler') {
            genericHauler.run(creep)
        }
    }
}