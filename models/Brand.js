const mongoose = require('mongoose');

const brandSchema = mongoose.Schema({
    id:{
        type: Number,
        required: true,
        unique: true
    },
    brandName:{
        type: String,
        required: true
    },
    description:{
        type: String,
        required: true
    },
    active:{
        type: Boolean,
        required: true
    }
});

module.exports = mongoose.model('Brand', brandSchema);
