const apiUrlAuth = import.meta.env.VITE_API_URLAUTH;


export const loginUser = async (body) => {
    const response = await fetch(apiUrlAuth + "/api/auth/login", {
        method: "POST",
        headers: {
            "content-type": "application/json"
        },
        body: JSON.stringify(body)
    })

    if (!response.ok) {
        return null
    }
    return await response.json();

}


export const registerUser = async (body) => {
    const response = await fetch(apiUrlAuth + "/api/auth/register", {
        method: "POST",
        headers: {
            "content-type": "application/json"
        },
        body: JSON.stringify(body)
    })
    if (!response.ok) {
        return null
    }
    return await response.json()
}
