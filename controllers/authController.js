export const login = (req, res) => {
    const {email, password} = req.body;

    if(!email || !password){
        return res.status(400).json({
            success: false,
            message: "Email and password required"
        });
    }

    if(email === "admin@gmail.com" && password === "1234"){
        return res.status(200).json({
            success: true,
            message: "Logged in successfully",
            role: "admin"
        });
    }

    return res.status(401).json({
        success: false,
        message: "Invalid credentials"
    });
};