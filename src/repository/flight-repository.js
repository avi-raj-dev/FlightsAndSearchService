const { Flight }= require('..//models/index');

class FlightRepository {
    async createFlight(data){
        try{
            const flight= await Flight.create(data);
            return flight;
        }
        catch (error){
            console.log("Something went wrong in repository layer");
            throw {error};
        }
    }

    async getFlight(flightId){
        try{
            const flight= await Flight.findByPk(flightId);
            return flight;
        }
        catch(error){
            console.log("Something went wrong in repository layer");
            throw {error};
        }
    }
}

module.exports=FlightRepository;