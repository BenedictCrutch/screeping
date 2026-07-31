var genericHarvester = {
    run: function(creep) {
        
        if (creep.store.getFreeCapacity() == 0) {
            var myStructures = creep.pos.findClosestByPath(FIND_STRUCTURES, {
                filter: (structure) => {
                    return (structure.structureType == STRUCTURE_CONTAINER || structure.structureType == STRUCTURE_SPAWN || structure.structureType == STRUCTURE_STORAGE || structure.structureType == STRUCTURE_EXTENSION) && structure.store.getFreeCapacity() > 0;
                }
            })
            if (creep.transfer(myStructures, RESOURCE_ENERGY) == ERR_NOT_IN_RANGE) {
                creep.moveTo(myStructures);
            }
        } else {
            var closest = creep.pos.findClosestByPath(FIND_SOURCES);
            if (creep.harvest(closest) == ERR_NOT_IN_RANGE) {
                creep.moveTo(closest);
            }
        }
    }
}

module.exports = genericHarvester;