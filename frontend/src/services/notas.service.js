const apiUrlNotas = import.meta.env.VITE_API_URL


export const getListNotas = async () => {
    try {
        const response = await fetch(apiUrlNotas + "/notas", {
            method: "GET",
            headers: {
                "content-type": "application/json",

                "authorization": `Bearer ${localStorage.getItem("tkn")}`

            }
        })
        if (!response.ok) {
            return null
        }
        return await response.json()

    } catch (error) {
        console.log(error)
        return null

    }
}

export const createNota = async (body) => {
    try {
        const response = await fetch(apiUrlNotas + "/notas", {
            method: "POST",
            headers: {
                "content-type": "application/json",
                "authorization": `Bearer ${localStorage.getItem("tkn")}`

            }, body: JSON.stringify(body)
        })
        if (!response.ok) {
            return null

        }
        return await response.json()
    } catch (error) {
        console.log(error)
        return null
    }
}
export const deleteNota = async (id) => {
    try {
        const response = await fetch(apiUrlNotas + "/notas/" + id, {
            method: "DELETE",
            headers: {
                "content-type": "application/json",
                "authorization": `Bearer ${localStorage.getItem("tkn")}`

            }
        })
        if (!response.ok) {
            return null

        }
        return await response.json()
    } catch (error) {
        console.log(error)
        return null
    }
}


export const editNota = async (id, body) => {
    try {
        const response = await fetch(apiUrlNotas + "/notas/" + id, {
            method: "PUT",
            headers: {
                "content-type": "application/json",
                "authorization": `Bearer ${localStorage.getItem("tkn")}`

            }, body: JSON.stringify(body)
        })
        if (!response.ok) {
            return null

        }
        return await response.json()
    } catch (error) {
        console.log(error)
        return null
    }
}

