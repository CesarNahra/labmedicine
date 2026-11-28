# Health Management

This project helps you to manage your medical dependents like Patients and your employees like Doctors and Nurses

# Resources

There is here which my API can do, it support you to create, update(only one data or full data), find(one dependent or all dependents) and delete

| Patients | Doctors | Nurses
|-- |-- |--
| CREATE | CREATE | CREATE
| UPDATE | UPDATE | UPDATE
| FIND | FIND | FIND
| DELETE | DELETE | DELETE

# Endpoints

* Patients
    - CREATE
        - localhost:3000/patients
    - READ
        - localhost:3000/patients
    - UPDATE
        - localhost:3000/patients/:id
        - localhost:3000/patients/:id/status
    - DELETE
        - localhost:3000/patients/:id
* Doctors
    - CREATE
        - localhost:3000/doctors
    - READ
        - localhost:3000/doctors
    - UPDATE
        - localhost:3000/doctors/:id
        - localhost:3000/patients/:id/status
    - DELETE
        - localhost:3000/doctors/:id
* Nurses
    - CREATE
        - localhost:3000/nurses
    - READ
        - localhost:3000/nurses
    - UPDATE
        - localhost:3000/nurses/:id
    - DELETE
        - localhost:3000/nurses/:id

# Techs

* [JavaScript](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript) - Language widely used into project to applicate what your application will do

* [ExpressJS](https://expressjs.com/pt-br/4x/api.html) - JavaScript framework, it's widely used to create routes in your API

* [Sequelize](https://sequelize.org/api/v6/identifiers) - Package that possibilitate to connect your API to database of your preference

* [Dotenv](https://www.npmjs.com/package/dotenv) - It's a package that create security to your API's sensitive datas

# Installation

1. First of all, we need to clone the project that allocated in my [GitHub](https://www.github.com/CesarNahra), go into Repositories, access the repository named labmedicine, then go to Code and click on Dowload Zip

2. Project in your PC yet you run Virtual Studio Code or an IDE of your preference

3. Open a terminal on your IDE and start to write these command lines

```

npm install (to install all projects dependencies)

node index.js

```

Automatically project will start

# Author

Cesar Nahra - My [Github](https://www.github.com/CesarNahra)