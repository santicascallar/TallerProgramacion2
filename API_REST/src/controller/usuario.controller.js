import usuarioService from "../services/usuario.service.js"

const getUsuarios = async (req, res) => {
    const usuarios = await usuarioService.getUsuarios()
    if(usuarios.length === 0) res.send("No hay datos!")
    res.send(usuarios)
}

/*const getUsuarioById = async (req, res) => {
    const user = await usuarioService.getUsuarioById()
    res.send(user)
}*/

const postUsuarios = async (req, res) => {
    const user = req.body
    if(user != null) {
        const data = await usuarioService.postUsuarios(user)
        res.send(data)
    }
    else{
        res.send("Error!")
    }
    
}

const putUsuarios = async (req, res) => {
    const { id } = req.params
    const user = req.body
    const data = await usuarioService.putUsuarios(id, user)
    res.send(data)
}

const patchUsuarios = async (req, res) => {
    const { id } = req.params
    const user = req.body
    if(user != null){
        const data = await usuarioService.patchUsuarios(id, user)
        res.send(data)
    }
    else{
        res.send("Datos sin modificar!")
    }
    
}

export default {
    getUsuarios,
    //getUsuarioById,
    postUsuarios,
    putUsuarios,
    patchUsuarios
}