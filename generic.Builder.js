var genericUpgrader = require("generic.Upgrader"); // Game.spawns['Spawn'].spawnCreep([WORK,CARRY,MOVE], "Newbotty", {memory: {role: 'genericUpgrading', upgrading: false}});

var genericBuilder = {
    run: function(creep) {
        if (creep.store.getUsedCapacity() == 0) {
            creep.memory.building = false;
        }
        if (creep.store.getFreeCapacity() == 0) {
            creep.memory.building = true;
        }
        if (creep.memory.building) {
            var buildSites = creep.pos.findClosestByPath(FIND_CONSTRUCTION_SITES);
            if (buildSites) { //build
                if (creep.build(buildSites) == ERR_NOT_IN_RANGE) {
                    creep.moveTo(buildSites);
                }
            } else {
                creep.memory.upgrading = false;
                genericUpgrader.run(creep);
            }
        }
        if (!creep.memory.building) {
            var storageSpots = creep.pos.findClosestByPath(FIND_STRUCTURES, {
                filter: (structure) => {
                    return (structure.structureType == STRUCTURE_CONTAINER ||structure.structureType == STRUCTURE_STORAGE) && structure.store.getUsedCapacity() > 0;
                }
            })
            if (storageSpots) {
                if (creep.withdraw(storageSpots, RESOURCE_ENERGY, creep.store.getFreeCapacity()) == ERR_NOT_IN_RANGE) {
                    creep.moveTo(storageSpots);
                }
            } else {
                genericUpgrader.run(creep);
            }
        }
    }
}

module.exports = genericBuilder;