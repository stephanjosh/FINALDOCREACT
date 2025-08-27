import *as tutorials from "../config/controllers/tutorial.controller.js"
import express from "express";

//my routes
export default (app) =>{
    let router = express.Router();

    //create new tutorial
    router.post('/', tutorials.create);

    //retrieve all tutorials
    router.get('/', tutorials.findAll)

    //retrieve a single tutorial with id
    router.get('/', tutorials.findOne)

    //update a tutorial with id
    router.post('/', tutorials.update)

    //delete tutorial with id
    router.delete('/', tutorials.deleteOne)

    //delete all tutorials
    router.delete('/', tutorials.deleteAll)

    //find all published tutorials
    router.get('/', tutorials.findAll)

    app.use('/api/tutorials', router)
}