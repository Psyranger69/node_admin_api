let products = [];

export const getProducts = (req, res) => {
    res.status(200).json(products);
};

export const createProduct = (req, res) => {
    const {product, price} = req.body;

    if(!product || !price){
        return res.status(400).json({success: false, message: "Please enter required field"});
    }

    const newProduct = {
        id : Date.now(),
        product,
        price
    };

    products.push(newProduct);
    res.status(201).json({success: true, message: "New Product Added"});
};

export const updateProduct = (req, res) => {
    const id = req.params.id;
    const newData = req.body;

    const index = products.findIndex(p => p.id == id);

    if(index == -1){
        return res.status(404).json({success: false, message: "Product not found"});
    }

    products[index] = [...products[index], ...req.body];

    res.status(200).json({success: true, message: "Product Details Updated", data: products[index]});
};

export const deleteProduct = (req, res) => {
    const id = req.params.id;
    const index = products.findIndex(p => p.id == id);

    if(index == -1){
        return res.status(404).json({success: false, message: "Product not found"});
    }

    products.splice(index, 1);

    res.status(200).json({success: true, message: "Product deleted"});

};