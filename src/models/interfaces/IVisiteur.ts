import { IVisite } from "./IVisite"; 
import { IPortefeuille } from "./IPortefeuille"; 
import { IUser } from "./IUser";

/**
 * Interface représentant un visiteur
 * Hérite de IUser pour les champs d'authentification (email, password, role)
 */
export interface IVisiteur extends IUser {
  nom: string;
  prenom: string;
  tel: string;
  dateEmbauche?: Date;

  visites?: IVisite[]; 
  portefeuille?: IPortefeuille[];

  isJunior: () => boolean;
}

/**
 * Interface pour la création d'un visiteur
 */
export interface ICreateVisiteur {
  email: string;
  password: string;
  nom: string;
  prenom: string;
  tel: string;
  dateEmbauche?: Date;
}
