const Joi = require('joi')
const BaseModel = require('../utils/base-model.js')

module.exports = new BaseModel('Quiz', {
  theme: Joi.string().required(),
  name: Joi.string().required(),
  // On autorise un tableau, même vide
  questions: Joi.array().items(Joi.object()).default([])
})
