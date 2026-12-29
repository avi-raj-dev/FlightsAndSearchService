# Welcome to Flights Service

## Project Setup
 - clone the project on your local.
 - Execute the `npm install` on the same path as of your root directory of the downloaded project.
 - Create a `.env` file in the root directory and add the following environment variable
    - Prot= 3000
 - Inside the`src/config` folder create a new file `config.json` and then add the following piece of json
```
{
  "development": {
    "username": "Your_DB_Login_Name",
    "password": <Your_DB_Password>,
    "database": "Flights_Search_DB_Dev",
    "host": "127.0.0.1",
    "dialect": "mysql"
  }
}
```
 - Once you've added your dp congiq as listed above, go to src folder from your terminal and execute `npx sequelize db:create` and then execute `npx sequelize db:migrate`
```

## DB Design
 - Airplane Table
 - Flight Table
 - Airport
 - City

 - A flight belongs to an airplane but one airplane can be used in multiple flights.
 - A city has many airports but one airport belongs to a city.
 - One airport can have many flights but a flight belongs to one airport. 


## Tables

### City -> id, name, craeted_at, updated_at
### Airport -> id, name, city_id, address, created_at, updated_at
  Relationship -> City has many airports and Airport belongs to a city(one to many).

### To create model
 -```npx sequelize model:generate --name City --attributes name:String```

 expose an api that can add multiple cities in one go (maybe pass an array in request body no loops at all). 
 Write a crud for airports.
 Add an api in the city resource for getting all the airports of a city.