var genericBuilder = require("generic.Builder"); // Game.spawns['Spawn'].spawnCreep([WORK,CARRY,MOVE], "Newbotty", {memory: {role: 'genericBuilder', building: false}});

var genericRepairer = {
    run: function(creep) {
        if (creep.store.getUsedCapacity() == 0) {
            creep.memory.repairing = false;
        }
        if (creep.store.getFreeCapacity() == 0) {
            creep.memory.repairing = true;
        }
        if (creep.memory.repairing) {
            var myStructures = creep.room.find(FIND_STRUCTURES, {
                filter: (structure) => structure.hits < structure.hitsMax
            });
            if (myStructures.length > 0) { //repair
                creep.memory.idle = false;
                if (creep.repair(myStructures[0]) == ERR_NOT_IN_RANGE) {
                    creep.moveTo(myStructures[0]); 
                }
            } else {
                creep.memory.idle = true;
                genericBuilder.run(creep);
            }
        }
        if (!creep.memory.repairing) {
            var storageSpots = creep.pos.findClosestByPath(FIND_STRUCTURES, {
                filter: (structure) => {
                    return (structure.structureType == STRUCTURE_CONTAINER ||structure.structureType == STRUCTURE_STORAGE) && structure.store.getUsedCapacity() > 0;
                }
            })
            if (storageSpots) {
                if (creep.withdraw(storageSpots, RESOURCE_ENERGY, creep.store.getFreeCapacity()) == ERR_NOT_IN_RANGE) {
                    creep.moveTo(storageSpots);
                }
            }
        }
    }
}

module.exports = genericRepairer;