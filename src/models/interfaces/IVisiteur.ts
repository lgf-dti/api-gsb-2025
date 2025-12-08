import { Types } from "mongoose";

/**
 * Interface représentant un visiteur
 */
export interface IVisiteur{
  _id?: string;
  nom: string;
  prenom: string;
  email: string;
  tel: string;
  dateEmbauche?: Date;
  porteFeuillePraticiens?: Types.ObjectId[];
  createdAt?: Date;
  updatedAt?: Date;
}


/**
 * Interface pour la création d'un visiteur
 */
export interface ICreateVisiteur {
  nom: string;
  prenom: string;
  email: string;
  tel: string;
  dateEmbauche?: Date;
}
