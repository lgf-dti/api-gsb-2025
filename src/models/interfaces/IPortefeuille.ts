import { Types } from "mongoose";

/**
 * Interface représentant le portefeuille d'un visiteur
 */
export interface IPortefeuille{
    _id?: string;
    dateDebutSuivi: Date;
    dateFinSuivi?: Date;
    praticienId: Types.ObjectId;
    visiteurId: Types.ObjectId;
}


/**
 * Interface pour ajouter un praticien dans le portefeuille
 */
export interface IAddPraticienToPortefeuille{
    dateDebutSuivi: Date;
    dateFinSuivi?: Date;
    praticienId: Types.ObjectId;
    visiteurId: Types.ObjectId;
}   
