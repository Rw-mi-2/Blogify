const { validateToken } = require("../services/authentication")

function checkForAuthenticationCookie (cookiename) {
    return (req , res , next)=> {
        const tokencookievalue = req.cookies[cookiename]
        if(!tokencookievalue)
           return next()

        try
        {
            const userPayload = validateToken(tokencookievalue)
            req.user = userPayload
        }  
        catch(error){
        }   

        return next()
    }
}

module.exports = {
    checkForAuthenticationCookie
}