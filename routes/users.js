import express from 'express';
import { handleAllRequests, getusersbyId, updateuserdatabyId , deleteuserdatabyId , createnewUser} from '../controllers/users.js';

const router = express.Router();



//handelling all the requests on  -- /users
router.route("/")
.get( handleAllRequests)
.post( createnewUser)

router.route('/:id')
.get( getusersbyId)
.patch(updateuserdatabyId)
.delete(deleteuserdatabyId)


export default router;
