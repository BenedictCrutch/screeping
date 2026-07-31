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
            var myStructures = creep.pos.findClosestByPath(FIND_STRUCTURES, {
                filter: (structure) => structure.hits < structure.hitsMax
            });
            if (myStructures) { //repair
                creep.memory.idle = false;
                if (creep.repair(myStructures) == ERR_NOT_IN_RANGE) {
                    creep.moveTo(myStructures); 
                }
            } else {
                creep.memory.idle = true;
                creep.memory.building = false;
                genericBuilder.run(creep);
                return;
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