const mongoose = require('mongoose');

const categorySchema = mongoose.Schema({
    id:{
        type: Number,
        required: true,
        unique: true
    },
    categoryName:{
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

module.exports = mongoose.model('Category', categorySchema);
