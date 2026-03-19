
import { VisiteurModel, IVisiteurDocument } from '../models/Visiteur';
import { ICreateVisiteur } from '../models/interfaces/IVisiteur';
import bcrypt from 'bcrypt';
/**VisiteurModel
 * Service pour gérer la logique métier des visiteurs
 */
export class VisiteurService {
  /**
   * Créer un nouveau visiteur
   */
  public async createVisiteur(visiteurData: ICreateVisiteur): Promise<IVisiteurDocument> {
    try {
      // Vérifier si l'email existe déjà
      const existingVisiteur = await VisiteurModel.findOne({ email: visiteurData.email });

      if (existingVisiteur) {
        throw new Error(`Un visiteur avec l'email ${visiteurData.email} existe déjà`);
      }
      // Hacher le mot de passe avant de sauvegarder
      const hashedPassword = await bcrypt.hash(visiteurData.password, 10);
      // Créer et sauvegarder le visiteur
      const visiteur = new VisiteurModel({ ...visiteurData, password: hashedPassword, role: 'visiteur' });
      await visiteur.save();
      return visiteur;
    } catch (error: any) {
      // Gestion des erreurs de validation Mongoose
      if (error.name === 'ValidationError') {
        const messages = Object.values(error.errors).map((err: any) => err.message);
        const errorMessage = `Validation échouée: ${messages.join(', ')}`;
        console.error('[ValidationError]', errorMessage);
        throw new Error(errorMessage);
      }
      console.error('[Error]', error);
      throw error;
    }
  }


  /**
   * Récupérer tous les visiteurs
   */
  public async getAllVisiteurs(): Promise<IVisiteurDocument[]> {
    try {
      const visiteurs = await VisiteurModel.find()
        .sort({ createdAt: -1 })
        .select('-visites -portefeuille -porteFeuillePraticiens -dateEmbauche -__v -createdAt -updatedAt')
        .exec();
      return visiteurs;
    } catch (error) {
      throw new Error('Erreur lors de la récupération des visiteurs');
    }
  }


  /**
   * Récupérer un visiteur par son ID
   */
  public async getVisiteurById(id: string): Promise<IVisiteurDocument | null> {
    try {
      const visiteur = await VisiteurModel.findById(id)
        .select('nom prenom -_id')
        .exec();

      if (!visiteur) {
        throw new Error(`Visiteur avec l'ID ${id} introuvable`);
      }
      return visiteur;
    } catch (error: any) {
      if (error.name === 'CastError') {
        throw new Error(`ID invalide: ${id}`);
      }
      throw error;
    }
  }


}
