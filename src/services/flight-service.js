const { FlightRepository, AirplaneRepository }= require('../repository/index');
const { compareTime }= require('../utils/helper');

class FlightService {

    constructor(){
        this.airplaneRepository= new AirplaneRepository();
        this.flightRepository= new FlightRepository();
    }
    /**
     * {
     *  flightNumber,
     *  airplaneId,
     *  departureAirportId,
     *  arrivalAirportId,
     *  arrivalTime,
     *  departureTime,
     *  price,
     * boardingGate,
     * totalSeats->airplane
     * }
     *
     */
    async createFlight(data){
        try{
            if(!compareTime(data.arrivalTime, data.departureTime)){
                throw {error: 'Arrival time cannot be less than departure time'};
            }
            const airplane= await this.airplaneRepository.getAirplane(data.airplaneId);
            const flight= await this.flightRepository.createFlight({...data, totalSeats: airplane.capacity});
            return flight;
        }
        catch(error){
            console.log("Something went wrong in service layer");
            throw {error};
        }
    }

    async getAllFlightData(flightId){
        try{
            const flight=await this.flightRepository.getAllFlight(flightId);
            return flight;
        }
        catch(error){
            console.log("Something went wrong in service layer");
            throw {error};
        }
    }
}

module.exports= FlightService;