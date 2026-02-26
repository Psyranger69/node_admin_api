import { json } from "express";

let users = [];

export const getUser = (req, res) => {
    res.status(200).json(users);
};

export const createUser = (req, res) => {
    const {name, email} = req.body;

    if(!name || !email){
        return res.status(400).json({success: false, message: "Please enter name and email"});
    }

    const newUser = {
        id: Date.now(),
        name,
        email
    };
    users.push(newUser);

    res.status(201).json({success: true, message: "User added", data: newUser});

}


export const updateUser = (req, res) => {
    const id = req.params.id;
    const newData = req.body;

    const index = users.findIndex(u => u.id == id);

    if(index == -1){
        return res.status(404).json({success: false, message: "User not found"});
    }

    users[index] = {...users[index], ...newData};

    res.status(200).json({
        success: true,
        message: "User updated",
        data: users[index]
    });
};

export const deleteUser = (req, res) => {
    const id = req.params.id;

    const index = users.findIndex(u => u.id == id);

    if(index == -1){
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }

    users.splice(index, 1);

    res.status(200).json({
        success: true,
        message: "User deleted"
    });
};