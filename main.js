var genericHarvester = require("generic.Harvester"); // Game.spawns['Spawn'].spawnCreep([WORK,CARRY,MOVE], "Newbotty", {memory: {role: 'genericHarvester'}});
var genericBuilder = require("generic.Builder"); // Game.spawns['Spawn'].spawnCreep([WORK,CARRY,MOVE], "Newbotty", {memory: {role: 'genericBuilder', building: false}});
var genericRepairer = require("generic.Repairer"); // Game.spawns['Spawn'].spawnCreep([WORK,CARRY,MOVE], "Newbotty", {memory: {role: 'genericRepairer', repairing: false}});
var genericUpgrader = require("generic.Upgrader"); // Game.spawns['Spawn'].spawnCreep([WORK,CARRY,MOVE], "Newbotty", {memory: {role: 'genericUpgrading', upgrading: false}});
var genericHauler = require("generic.Hauler"); // Game.spawns['Spawn'].spawnCreep([WORK,CARRY,MOVE], "Newbotty", {memory: {role: 'genericHauling'});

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
    
    if (genericHarvesterCreeps.length < 2) {
        var botName = ("genericHarvester" + Game.time);
        Game.spawns['Spawn'].spawnCreep([WORK, WORK ,CARRY,MOVE], botName, {memory: {role: 'genericHarvester', idle: false}});;
    }

    if (genericHaulerCreeps.length < 1) {
        var botName = ("genericHauler" + Game.time);
        Game.spawns['Spawn'].spawnCreep([WORK, WORK ,CARRY,MOVE], botName, {memory: {role: 'genericHauler', idle: false}});;
    }
    
    if (genericBuilderCreeps.length < 1) {
        var botName = ("genericBuilder" + Game.time);
        Game.spawns['Spawn'].spawnCreep([WORK, WORK ,CARRY,MOVE], botName, {memory: {role: 'genericBuilder', building: false, idle: false}});;
    }
    
    if (genericRepairerCreeps.length < 1) {
        var botName = ("genericRepairer" + Game.time);
        Game.spawns['Spawn'].spawnCreep([WORK,CARRY,MOVE], botName, {memory: {role: 'genericRepairer', repairing: false, idle: false}});;
    }

    if (genericUpgraderCreeps.length < 1) {
        var botName = ("genericUpgrader" + Game.time);
        Game.spawns['Spawn'].spawnCreep([WORK,CARRY,MOVE], botName, {memory: {role: 'genericUpgrader', upgrading: false, idle: false}});;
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