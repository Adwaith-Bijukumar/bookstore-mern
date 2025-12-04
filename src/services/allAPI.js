import CommonAPI from "./commonAPI"
import serverURL from "./serverURL"

// register api : called by Auth component when register btn clicked
export const registerAPI = async (reqBody)=>{
   return await CommonAPI("POST",`${serverURL}/register`,userDetails)
}







