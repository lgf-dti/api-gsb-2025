import { Router } from 'express';
import { VisiteurController } from '../controllers/Visiteur';
import { PortefeuilleController } from '../controllers/Portefeuille';
import { requestLimiter } from '../middlewares/rateLimiter';
import { createVisiteurRules } from '../validators/visiteurValidator';
import { dataValidation } from '../middlewares/dataValidation'; 
import {authJWT} from '../middlewares/auth';

/**
 * Configuration des routes pour les visiteurs
 */
export class VisiteurRoutes {
  public router: Router;
  private visiteurController: VisiteurController;
  private portefeuilleController: PortefeuilleController;

  constructor() {
    this.router = Router();
    this.visiteurController = new VisiteurController();
    this.portefeuilleController = new PortefeuilleController();
    this.initializeRoutes();
  }

  private initializeRoutes(): void {
 
    
    // POST /api/visiteurs - Créer un visiteur
    //this.router.post('/', requestLimiter, createVisiteurRules, dataValidation, this.visiteurController.createVisiteur);
        // GET /api/visiteurs - Récupérer tous les visiteurs
    this.router.get('/', requestLimiter, authJWT, this.visiteurController.getAllVisiteurs);
        // GET /api/visiteurs/:id - Récupérer un visiteur par ID
    this.router.get('/:id', authJWT, this.visiteurController.getVisiteurById);
    // POST /api/auth/signup - Créer un compte 
    this.router.post('/creeruncompte', this.visiteurController.creerUnCompte); 
        // POST /api/auth/signup - Créer un compte 
    this.router.post('/connexion', this.visiteurController.seConnecter); 


    // --- Gestion du Portefeuille ---
    // POST /api/visiteurs/:id/portefeuille - Ajouter un praticien au portefeuille
       this.router.post('/:visiteurId/portefeuille', this.portefeuilleController.ajouterPraticien);
    // GET /api/visiteurs/:id/portefeuille - Voir le portefeuille d'un visiteur
    this.router.get('/:visiteurId/portefeuille', this.portefeuilleController.getPortefeuille);
        // GET /api/visiteurs/:id/portefeuilleActif - Voir le portefeuille atif d'un visiteur
    this.router.get('/:visiteurId/portefeuilleActif', this.portefeuilleController.getPortefeuilleActif);
    // DELETE /api/visiteurs/:id/portefeuille/:praticienId - Retirer un praticien
    this.router.delete('/:visiteurId/portefeuille/:praticienId', this.portefeuilleController.retirerPraticien);
    // PATCH /api/visiteurs/:id/portefeuille - Arrêter le suivi d'un praticien
    this.router.patch('/:visiteurId/portefeuille', this.portefeuilleController.arreterSuiviPraticien);
    // GET /api/visiteurs/:id/portefeuille/count - Compter les praticiens du portefeuille
    this.router.get('/:visiteurId/portefeuille/count', this.portefeuilleController.countPraticiensPortefeuille);
    // GET /api/visiteurs/:id/portefeuille/actif/count - Compter les praticiens actifs du portefeuille
    this.router.get('/:visiteurId/portefeuille/actif/count', this.portefeuilleController.countPraticiensActifsPortefeuille);

  }
}


