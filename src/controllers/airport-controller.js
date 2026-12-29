const { AirportService }= require('../services/index');

const airportService= new AirportService();

/**
 * 
 * POST
 * data->req.body
 */
const create = async (req, res) => {
    try{
        const airport= await airportService.createAirport(req.body);
        return res.status(201).json({
            data: airport,
            success: true,
            message: 'Successfully created the airport.',
            err: {}
        });
    }
    catch(error){
        console.log(error);
        return res.status(500).json({
            data: {},
            success: false,
            message: 'Not able to create the airport.',
            err: error
        })
    }
}


// DELETE -> /airport/:id
const destroy = async (req, res) => {
    try{
        const response= await airportService.deleteAirport(req.params.id);
        return res.status(200).json({
            data: response,
            success: true,
            message: 'Successfully deleted the airport.',
            err: {}
        });
    }
    catch(error){
        console.log(error);
        return res.status(500).json({
            data: {},
            success: false,
            message: 'Not able to delete the airport.',
            err: error
        })
    }
}

// GET -> /airport/:id
const get = async (req, res) => {
    try{
        const airport= await airportService.getAirport(req.params.id);
        return res.status(200).json({
            data: airport,
            success: true,
            message: 'Successfully fetched the airport.',
            err: {}
        });
    }
    catch(error){
        console.log(error);
        return res.status(500).json({
            data: {},
            success: false,
            message: 'Not able to get the airport.',
            err: error
        })
    }
}

// PATCH -> /airport/:id -> req.body
const update = async (req, res) => {
    try{
        const airport= await airportService.updateAirport(req.params.id, req.body);
        return res.status(200).json({
            data: airport,
            success: true,
            message: 'Successfully updated the airport.',
            err: {}
        });
    }
    catch(error){
        console.log(error);
        return res.status(500).json({
            data: {},
            success: false,
            message: 'Not able to update the airport.',
            err: error
        })
    }
}

const getAll = async (req, res) => {
    try{
        const airports = await airportService.getAllAirports(req.query);
        return res.status(200).json({
            data: airports,
            success: true,
            message: 'Successfully fetched all the airports.'
        })
    }
    catch(error){
        console.log(error);
        return res.status(500).json({
            data: {},
            success: false,
            message: 'Not able to fetch the airports.',
            err: error
        })
    }
}
module.exports={
    create,
    destroy,
    get,
    update,
    getAll,
}