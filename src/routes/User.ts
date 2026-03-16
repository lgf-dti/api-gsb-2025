import { Router } from 'express';
import { signup, login,  } from '../controllers/User';
import { createVisiteurRules } from '../validators/visiteurValidator';
import { dataValidation } from '../middlewares/dataValidation'; 

export class UserRoutes {

    public router: Router;

    constructor() {
        this.router = Router();
        this.initializeRoutes();
    }

    private initializeRoutes(): void {
        // POST /api/auth/signup - Créer un compte 
        this.router.post('/signup', createVisiteurRules, dataValidation, signup);
        // POST /api/auth/login - Se connecter 
        this.router.post('/login', login);
    }
}
