/**
 * Interface représentant un utilisateur (base de l'authentification)
 */
export interface IUser {
  _id?: string;
  email: string;
  password: string;
  role: string;
  createdAt?: Date;
  updatedAt?: Date;
}

/**
 * Interface pour la création d'un utilisateur
 */
export interface ICreateUser {
  email: string;
  password: string;
  role: string;
}
