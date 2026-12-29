const { Op }=require('sequelize');
const { Airport }= require('../models/index')

class AirportRepository {
    async createAirport(data){
        try{
            const airport= await Airport.create(data);
            return airport;
        }
        catch (error){
            console.log("Something went wrong in repository layer");
            throw {error};
        }
    }

    async deleteAirport(airportId){
        try{
            await Airport.destroy({
                where: {
                    id: airportId
                }
            });
            return true;
        }
        catch(error){
            console.log("Something went wrong in repository layer");
            throw {error};
        }
    }

    async updateAirport(airportId, data){
        try{
            //Does not return updated object
            // const airport= await Airport.update(
            //     data,{
            //         where:{
            //             id: airportId,
            //         },
            //     },
            // )
            const airport = await Airport.findByPk(airportId);
            Object.assign(airport,data);
            await airport.save();
            return airport;
        }
        catch(error){
            console.log("Something went wrong in repository layer");
            throw {error};
        }
    }

    async getAirport(airportId){
        try{
            const airport= await Airport.findByPk(airportId);
            return airport;
        }
        catch(error){
            console.log("Something went wrong in repository layer");
            throw {error};
        }
    }

    async getAllAirports(filter){ //filter can be empty
        try{
            if(filter.name) {
                const airports= await Airport.findAll({
                    where: {
                        name: {
                            [Op.startsWith]: filter.name
                        }
                    },
                    limit: 5
                });
                return airports;
            }
            const airports= await Airport.findAll();
            return airports;
        }
        catch(error){
            console.log("Something went wrong in repository layer");
            throw {error};
        }
    }
}

module.exports=AirportRepository;