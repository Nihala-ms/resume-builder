//axios configuration

import axios from "axios"
import { data } from "react-router-dom"

//create a var
const commonAPI=async (httpMethod,url,reqBody)=>{
    const reqConfig={
        method:httpMethod,
        url,
        data:reqBody
    }

//return axios instance for api call
return await axios(reqConfig).then((res=>{
    return res
})).catch(err=>{
    return err
})
}

export default commonAPI