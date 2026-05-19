import axios from 'axios'


const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_API;
const PEXELS_KEY = import.meta.env.VITE_PEXEL_API;

export const fetchPhotos = async (query, page = 1, per_page = 20) => {
    const res = await axios.get("https://api.unsplash.com/search/photos", {
        params: {
            query,
            page,
            per_page
        },
        headers: {
            Authorization: `Client-ID ${UNSPLASH_KEY}`
        }
    })

    return res.data;
}

export const fetchvideos = async (query, page = 1, per_page = 15) => {
    const res = await axios.get("https://api.pexels.com/v1/videos/search", {
        params: {
            query,
            page,
            per_page  
        },
        headers: {
            Authorization: PEXELS_KEY
        }
    })

    return res.data;
}

