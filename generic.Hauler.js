var genericHauler = {
    run: function(creep) {
        if (creep.store.getFreeCapacity() == 0) {
            var myStructures = creep.pos.findClosestByPath(FIND_STRUCTURES, {
                filter: (structure) => {
                    return (structure.structureType == STRUCTURE_SPAWN || structure.structureType == STRUCTURE_EXTENSION) && structure.store.getFreeCapacity() > 0;
                }
            })
            if (creep.transfer(myStructures, RESOURCE_ENERGY) == ERR_NOT_IN_RANGE) {
                creep.moveTo(myStructures);
            }
        } else {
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

module.exports = genericHauler;