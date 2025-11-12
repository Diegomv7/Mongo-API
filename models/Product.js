const mongoose = require('mongoose');

const productSchema = mongoose.Schema({
    id:{
        type: Number,
        required: true,
        unique: true
    },
    productName:{
        type: String,
        required: true
    },
    price:{
        type: Number,
        required: true
    },
    image:{
        type: String,
        required: true
    },
    categoryId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: true
    },
    brandId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Brand',
        required: true
    }
});

module.exports = mongoose.model('Product', productSchema);
