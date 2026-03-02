let statuscode = 401

switch(statuscode)
{
    case 200:
        console.log("okPASS - OK: Request successful")
        break
    case 201:
        console.log("PASS - Created: Resource created successfully")
         break
     case 301:
         console.log("WARNING - Moved Permanently: URL has changed")  
        break
     case 400:
        console.log("FAIL - Bad Request: Check request payload")
        break 
    case 401:
        console.log("FAIL - Unauthorized: Check auth token") 
        break   
    default:
        console.log("UNKNOWN - Unhandled status code")
}

