/**
 * Interface représentant un visiteur
 */
export interface IVisiteur{
  _id?: string;
  nom: string;
  prenom: string;
  email: string;
  tel: string;
  datembauche?: Date;
}


/**
 * Interface pour la création d'un visiteur
 */
export interface ICreateVisiteur {
  nom: string;
  prenom: string;
  email: string;
  tel: string;
  datembauche?: Date;
}
