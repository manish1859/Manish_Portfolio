const validateFields = (req, res, next) => {
    const fields = ["name", "username", "city"];

    for (const field of fields) {
        const value = req.body?.[field];

        if (value && !/^[a-zA-Z0-9 ]+$/.test(String(value).trim())) {
            return res.status(400).json({
                success: false,
                message: `${field} cannot contain special characters`
            });
        }
    }

    next();
};

export default validateFields;