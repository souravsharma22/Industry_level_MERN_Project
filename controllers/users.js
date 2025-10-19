import user from "../models/user.js";

async function handleAllRequests(req, res){
    const alldbusers = await user.find({});
    return res.json(alldbusers);
}

async function getusersbyId(req,res) {
    const Singleuser = await user.findById(req.params.id);
    if(!user) 
        return res.status(404).json({msg:"User not found"})
    return res.json(Singleuser)
}

async function updateuserdatabyId(req, res) {
    await user.findByIdAndUpdate(req.params.id , {last_name: "changed"})
    return res.json({status : "Success"})
}
async function deleteuserdatabyId(req, res) {
    await user.findByIdAndDelete(req.params.id)
    return res.json({status : "Successfully deleted"})
}

async function createnewUser(req , res) {
    const data = req.body;
    console.log(data);
    let result = await user.create({
        first_name: data.first_name,
        last_name: data.last_name,
        gender: data.gender,
        email: data.email,
        job_title: data.job_title
    })
    return res.status(201).json({ msg: " A new user is created successfully" , id : result._id})
}


export {
    handleAllRequests,
    getusersbyId,
    updateuserdatabyId,
    deleteuserdatabyId,
    createnewUser
}