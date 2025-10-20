const validatePost = async (req, res, next) => {
    if (!req.body.id && !req.body.nombre && !req.body.edad && !req.body.nota) return res.send("NAME es obligatorio.")
    next()
}

export default {
    validatePost,
}