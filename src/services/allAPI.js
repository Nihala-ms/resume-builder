//addResumeAPI-POST
import commonAPI from "./commonAPI"
import server_url from "./serverurl"

export const addResumeAPI=async(resume)=>{
    return await commonAPI('POST',`${server_url}/resumes`,resume)
}

//editResume API
export const editResumeAPI=async(id,resume)=>{
    return await commonAPI('PUT',`${server_url}/resumes/${id}`,resume)
}

//addDownloadHistory API
export const addDownloadHistoryAPI=async(resume)=>{
    return await commonAPI('POST',`${server_url}/history`,resume)
}

//getDownloadHistory API
export const getDownloadHistoryAPI=async()=>{
    return await commonAPI('GET',`${server_url}/history`,{})
}

//deleteDownloadHistory API
export const deleteDownloadHistoryAPI=async(id)=>{
    return await commonAPI('DELETE',`${server_url}/history/${id}`,{})
}

//getAResumeAPI
export const getAResumeApi=async(id)=>{
    return await commonAPI('GET',`${server_url}/resumes/${id}`,{})
}

//