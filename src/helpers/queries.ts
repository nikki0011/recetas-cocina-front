import type { Receta } from "../interfaces/recetas";

const urlRecetas = import.meta.env.VITE_RECETA
// const urlCategoria = import.meta.env.VITE_CATEGORIA

export const listarRecetasApi = async ():Promise<Response> =>{
    try{
        const respuesta = await fetch(urlRecetas)
        return respuesta
    }catch(error){
        console.error(error)
        throw error
    }
};

export const buscarRecetaApi = async (id:string):Promise<Response> =>{
    try{
        const respuesta = await fetch(`${urlRecetas}/${id}`)
        return respuesta
    }catch(error){
        console.error(error)
        throw error
    }
};

export const crearRecetaApi = async (receta: Receta):Promise<Response> =>{
    try{
        const respuesta = await fetch(urlRecetas, {
            method: 'POST',
            headers:{
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(receta)
        })
        return respuesta
    }catch(error){
        console.error(error)
        throw error
    }
};

export const editarRecetaApi = async (id:string, receta: Receta ):Promise<Response> =>{
    try{
        const respuesta = await fetch(`${urlRecetas}/${id}`, {
            method: 'PUT',
            headers:{
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(receta)
        })
        return respuesta
    }catch(error){
        console.error(error)
        throw error
    }
};


export const borrarRecetaApi = async (id:string):Promise<Response> =>{
    try{
        const respuesta = await fetch(`${urlRecetas}/${id}`, {
            method: 'DELETE'
        })
        return respuesta
    }catch(error){
        console.error(error)
        throw error
    }
};

// export const listarCategorias =  async ()=>{
//     try{
//         const respuesta = await fetch(urlCategoria) 
//         const categorias = await respuesta.json()
//         return categorias
//     }catch(error){
//         console.error(error)
//         throw error
//     }
// }
