const { FlightService }= require('../services/index');

const flightService= new FlightService();

const create= async (req,res) => {
    try{
        const flight= await flightService.createFlight(req.body);
        return res.status(201).json({
            data: flight,
            success: true,
            message: 'Successfully created the flight',
            err: {}
        })
    }
    catch(error){
        return res.status(404).json({
            data: {},
            success: false,
            message:'Not able to create the flight',
            err: error
        })
    }
}




module.exports={
    create
}