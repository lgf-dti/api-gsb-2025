import { PortefeuilleModel, IPortefeuilleDocument } from '../models/Portefeuille';
import { IAddPraticienToPortefeuille } from '../models/interfaces/IPortefeuille';
import { PraticienModel } from '../models/Praticien';
/**
 * Service pour gérer la logique métier du portefeuille
 */
export class PortefeuilleService {

  /**
   * Ajoute un praticien au portefeuille d'un visiteur (Création du lien)
   */
  public async ajouterPraticien(data: IAddPraticienToPortefeuille): Promise<IPortefeuilleDocument> {
    try {
      const lienExistant = await PortefeuilleModel.findOne({
        visiteur: data.visiteur,
        praticien: data.praticien
      });

      if (lienExistant) {
        throw new Error('Ce praticien est déjà dans le portefeuille de ce visiteur.');
      }

      const praticienExiste = await PraticienModel.findOne({ _id: data.praticien });

      if (!praticienExiste) {
        throw new Error('Le praticien n\'existe pas.');
      }


      const nouveauSuivi = new PortefeuilleModel({
        visiteur: data.visiteur,
        praticien: data.praticien,
        dateDebutSuivi: new Date()
      });
      await nouveauSuivi.save();

      return await nouveauSuivi.populate('praticien');

    } catch (error: any) {
      if (error.code === 11000) { // Erreur duplicata MongoDB si index unique composite
        throw new Error('Ce lien existe déjà.');
      }
      throw error;
    }
  }

  /**
   * Récupère tout le portefeuille d'un visiteur spécifique
   */
  public async getPortefeuilleByVisiteur(visiteurId: string): Promise<IPortefeuilleDocument[]> {
    try {
      const portefeuille = await PortefeuilleModel.find({ visiteur: visiteurId })
        .populate('praticien', 'nom prenom')
        .sort({ createdAt: -1 })  // Trie par ajout le plus récent
        .select('-createdAt -updatedAt -__v')
        .exec();

      return portefeuille;
    } catch (error) {
      throw new Error('Erreur lors de la récupération du portefeuille.');
    }
  }


  /**
   * Récupère le portefeuille de praticiens Actifs d'un visiteur spécifique
   */
  public async getPortefeuilleActifByVisiteur(visiteurId: string): Promise<IPortefeuilleDocument[]> {
    try {
      const portefeuille = await PortefeuilleModel.find({ visiteur: visiteurId, dateFinSuivi: null })
        .populate('praticien', 'nom prenom')
        .sort({ createdAt: -1 })  // Trie par ajout le plus récent
        .select('-createdAt -updatedAt -__v')
        .exec();

      return portefeuille;
    } catch (error) {
      throw new Error('Erreur lors de la récupération du portefeuille.');
    }
  }





  /**
   * Retire un praticien du portefeuille
   */
  public async retirerPraticien(visiteurId: string, praticienId: string): Promise<void> {
    try {
      const result = await PortefeuilleModel.findOneAndDelete({
        visiteur: visiteurId,
        praticien: praticienId
      });

      if (!result) {
        throw new Error('Lien introuvable dans le portefeuille.');
      }
    } catch (error) {
      throw error;
    }
  }

  /**
 * Arrête le suivi d'un praticien dans le portefeuille
 */
  public async arreterSuivi(visiteurId: string, praticienId: string): Promise<void> {
    try {
      const result = await PortefeuilleModel.findOneAndUpdate({
        visiteur: visiteurId,
        praticien: praticienId,
      }, {
        dateFinSuivi: new Date()
      });

      if (!result) {
        throw new Error('Lien introuvable dans le portefeuille.');
      }

    } catch (error) {
      throw error;
    }
  }

  public async countPraticiensPortefeuilleByVisiteur(visiteurId: string): Promise<number> {
    return PortefeuilleModel.countDocuments({ visiteur: visiteurId });
  }

  public async countPraticiensActifsPortefeuilleByVisiteur(visiteurId: string): Promise<number> {
    return PortefeuilleModel.countDocuments({ visiteur: visiteurId, dateFinSuivi: null });
  }
}