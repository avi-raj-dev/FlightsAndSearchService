const express= require("express");
const bodyparser= require("body-parser");
const { PORT }= require('./config/serverConfig');
const Apiroutes = require('./routes/index');
const db= require('./models/index')
const { Airport, City}=require('./models/index');

const setupAndStartServer= async() => {
    //create and express object
    const app=express();

    app.use(bodyparser.json( ));
    app.use(bodyparser.urlencoded({extended: true}));

    app.use('/api', Apiroutes);

    app.listen(PORT,async () => {
        console.log(`Server started at port ${PORT}`);

        // const airports=await Airport.findAll({
        //     include: [
        //          model: City
        //     ] 
        // })
        // console.log(airports);
        if(process.env.SYNC_DB==='true'){
            db.sequelize.sync({alter:true});
        }
        // const city= await City.findOne({
        //     where: {
        //         id: 7,
        //     }
        // });
        // const airports= await city.getAirports();
        // const newAirport= await Airport.create({
        //     name: 'Bidar Airport',
        //     cityId: 9
        // })
        // const newAirport= await Airport.findOne({
        //     where: {
        //         id: 34
        //     }
        // });
        // await city.addAirport(newAirport)
        // console.log(city, airports);
    });
}

setupAndStartServer();