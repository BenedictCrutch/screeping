var genericUpgrader = {
    run: function(creep) {
        if (creep.store.getUsedCapacity() == 0) {
            creep.memory.upgrading = false;
        }
        if (creep.store.getFreeCapacity() == 0) {
            creep.memory.upgrading = true;
        }
        if (creep.memory.upgrading) {
            var controllery = creep.room.controller
            if (controllery) { //repair
                if (creep.upgradeController(controllery) == ERR_NOT_IN_RANGE) {
                    creep.moveTo(controllery); 
                }
            }
        }
        if (!creep.memory.upgrading) {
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

module.exports = genericUpgrader;