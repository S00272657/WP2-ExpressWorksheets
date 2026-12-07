import { Router } from 'express';
import { AuthController } from '../controllers/auth';
import { validate } from '../middleware/validate.middleware';
import { registerZSchema, loginZSchema } from '../models/users';
import { authenticateJWT } from '../middleware/auth.middleware';
 

const router = Router();
const authController = new AuthController();

//REGISTER ROUTE
router.post('/register', validate(registerZSchema), authController.register);

//LOGIN ROUTE
router.post('/login', validate(loginZSchema), authController.login);

router.get('/me', authenticateJWT, authController.me);

//REFRESH ROUTE - no authenticateJWT, the refresh cookie is the proof of identity
router.post('/refresh', authController.refresh);

//LOGOUT ROUTE - no authenticateJWT, must work even if the access token has expired
router.post('/logout', authController.logout);

export default router;
