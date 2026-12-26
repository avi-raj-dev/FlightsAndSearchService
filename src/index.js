const express= require("express");
const bodyparser= require("body-parser");
const { PORT }= require('./config/serverConfig');
const Apiroutes = require('./routes/index');

const setupAndStartServer= async() => {
    //create and express object
    const app=express();

    app.use(bodyparser.json( ));
    app.use(bodyparser.urlencoded({extended: true}));

    app.use('/api', Apiroutes);

    app.listen(PORT,async () => {
        console.log(`Server started at port ${PORT}`);
    });
}

setupAndStartServer();