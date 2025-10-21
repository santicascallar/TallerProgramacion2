const usuarios = [
    {id: 1, nombre: "Gustavo", edad: "16", nota: 8},
    {id: 2, nombre: "Uriel", edad: "15", nota: 5},
    {id: 3, nombre: "Ana", edad: "18", nota: 1},
    {id: 4, nombre: "Federico", edad: "21", nota: 10}
]

const getUsuarios = async () => {
    return await usuarios
}

/*const getUsuarioById = async (id) => {
    const { id } = req.params
    const userId = usuarios.find((e) =>  e.id == id)
    return await userId
}*/

const postUsuarios = async (user) => {
    usuarios.push(user)
    return await user
}

const putUsuarios = async (id, user) => {
    const index = usuarios.findIndex((e) => e.id == id)
    
    if(index == -1){
        return "Error. No se encontró el id."
    } else {
        user.id = Number(id)
        usuarios.splice(index, 1, user)
        return user
    }
}

const patchUsuarios = async (id, user) => {
    const index = usuarios.findIndex((e) => e.id == id)
    if(index == -1){
        return "Error. No se encontró el id."
    } else {
        user.id = Number(id)
        const usuario = {...usuarios[index], ...user}
        usuarios.splice(index, 1, usuario)
        return usuario
    }
}


export default {
    getUsuarios,
    //getUsuarioById,
    postUsuarios,
    putUsuarios,
    patchUsuarios
}
