import fs from 'fs'
function logReqRes(filename) {
    return (req, res, next) => {
        let log = `${Date.now()} : ${req.method}  ${req.path}\n`
        fs.appendFile(filename, log, (err, data) => {
            console.log("log created successfully");
        })
        next();
    }

}

export  { logReqRes };