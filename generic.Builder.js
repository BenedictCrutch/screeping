var genericBuilder = {
    run: function(creep) {
        if (creep.store.getUsedCapacity() == 0) {
            creep.memory.building = false;
        }
        if (creep.store.getFreeCapacity() == 0) {
            creep.memory.building = true;
        }
        if (creep.memory.building) {
            var buildSites = creep.room.find(FIND_CONSTRUCTION_SITES);
            var myStructures = creep.room.find(FIND_STRUCTURES);
            if (buildSites.length > 0) { //build
                if (creep.build(buildSites[0]) == ERR_NOT_IN_RANGE) {
                    creep.moveTo(buildSites[0]);
                }
            }
            if (myStructures.length > 0) { //repair
                if (creep.build(myStructures[0]) == ERR_NOT_IN_RANGE) {
                    creep.moveTo(myStructures[0]); 
                }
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
            }
        }
    }
}

module.exports = genericBuilder;