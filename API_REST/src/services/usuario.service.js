import usuarioModel from "../models/usuario.model.js";

const getUsuarios = async () => {
    const usuarios = await usuarioModel.getUsuarios()
    return usuarios
}

/*const getUsuarioById = async (id) => {
    const user = await usuarioModel.getUsuarioById(id)
    return user
}*/

const postUsuarios = async (user) => {
    const data = await usuarioModel.postUsuarios(user)
    return data
}

const putUsuarios = async (id, user) => {
    const usuarios = await usuarioModel.putUsuarios(id, user)
    return usuarios
}

const patchUsuarios = async (id, user) => {
    const usuarios = await usuarioModel.patchUsuarios(id, user)
    return usuarios
}

export default {
    getUsuarios,
    //getUsuarioById,
    postUsuarios,
    putUsuarios,
    patchUsuarios
}