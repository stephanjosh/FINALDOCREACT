import db from "../../models/index.js";

const Op = db.Sequelize.Op;
const Tutorial = db.tutorials;

//Create and Save a new tutorial
export const create = (req, res) => {
  //Validate request
  if (!req.body.title) {
    res.status(400).send({
      message: "Content cannot be empty!",
    });
    return;
  }

  //create a tutorial
  const tutorial = {
    title: req.body.title,
    description: req.body.description,
    published: req.body.published ? req.body.published : false,
  };
  //save it in the db
  Tutorial.create(tutorial).then((data) => {
    res.status(500).send({
      message:
        err.message || "Some error occurred while creating the Tutorial.",
    });
  });
};
//retireve all tutorials
export const findAll = (req, res) => {
  //allow filter condition via query param
  const title = req.query.title;
  const condition = title ? { title: { [Op.like]: `%${title}%` } } : null;

  Tutorial.findAll({ where: condition })
    .then((data) => {
      res.send(data);
    })
    .catch((err) => {
      res.status(500).send({
        message:
          err.message || "Some error occurred while trieving tutorials",
      });
    });
};

export const findOne = (req, res) => {
  const id = req.params.id;

  Tutorial.findByPk(id)
    .then((data) => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Cannot find the tutorial with id =${id}.`,
        });
      }
    })
    .catch((err) => {
      res.status(500).send({
        message: "Error retrieving tutorial with id =" + id,
      });
    });
};

//update the db data
export const update = (req, res) => {
  const id = req.params.id;

  //update tutorial with specified ID
  Tutorial.update(req.body, {
    where: { id: id },
  })

    .then((num) => {
      if (num === 1) {
        res.send({
          message: "Tutorial was updated successfully.",
        });
      } else {
        res.send({
          message: `Cannot update tutorial with the id = ${id}. Maybe the tutorial was not found or req.body is empty`,
        });
      }
    })
    .catch((err) => {
      res.status(500).send({
        message: "Error updating Tutorial with id =" + id,
      });
    });
};
//delete tutorial by id
export const deleteOne = (req, res) => {
    const id = req.params.id;

    //delete tutorial with specified ID
    Tutorial.destroy({
        where: {id:id},
    })
    .then((num) =>{
        if(num===1){
            res.send({
                message:"Tutorial was deleted sucessfully"
            });
        }else{
            res.send({
                message:"Could not delete tutorial with od =${id}. Maybe tutorial could not be found."
            });
        }
    })
    .catch((err) =>{
        res.status(500).send({
            message: "Could not delete Tutorial with id = "+id,
        })
    })
};

//delete all tutorials
export const deleteAll = (req,res)=>{
    Tutorial.destroy({
        where:{},
        truncate: false,
    })
    .then((nums) =>{
        res.send({message: `${nums} Tutorials  were deleted successfully`})
    })
    .catch((err) =>{
        res.status(500).send({
            message:
            err.message || "Some error occurred while removing all tutorials"
        });
    });
}

export const findAllPublished = (req,res) =>{
    Tutorial.findAll({where: {published:true}})
    .then((data) =>{
        res.send(data)
    })
    .catch((err) =>{
        res.status(500).send({
            message: err.message || "Some errror occured while retrieving tutorials"
        })
    })
}


