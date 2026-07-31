var genericHauler = {
    run: function(creep) {
        if (creep.store.getUsedCapacity() == 0) {
            creep.memory.hauling = false;
        }
        if (creep.store.getFreeCapacity() == 0) {
            creep.memory.hauling = true;
        }
        if (creep.memory.hauling) {
            var myStructures = creep.pos.findClosestByPath(FIND_STRUCTURES, {
                filter: (structure) => {
                    return (structure.structureType == STRUCTURE_SPAWN || structure.structureType == STRUCTURE_EXTENSION || structure.structureType == STRUCTURE_TOWER) && (structure.store.getCapacity(RESOURCE_ENERGY) - structure.store[RESOURCE_ENERGY]) > 0;
                }
            })
            if (creep.transfer(myStructures, RESOURCE_ENERGY) == ERR_NOT_IN_RANGE) {
                creep.moveTo(myStructures);
            }
        }
        if (!creep.memory.hauling) {
            var storageSpots = creep.pos.findClosestByPath(FIND_STRUCTURES, {
                filter: (structure) => {
                    return (structure.structureType == STRUCTURE_CONTAINER ||structure.structureType == STRUCTURE_STORAGE) && structure.store.getUsedCapacity() > 0;
                }
            })
            if (storageSpots) {
                if (creep.withdraw(storageSpots, RESOURCE_ENERGY) == ERR_NOT_IN_RANGE) {
                    creep.moveTo(storageSpots);
                }
            }
        }
    }
}

module.exports = genericHauler;