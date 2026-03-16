import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../models/User';
import { VisiteurModel } from '../models/Visiteur';
import { validationResult, body } from 'express-validator';


export const signup = async (req: Request, res: Response): Promise<void> => {
    console.log('Données reçues pour la création de compte:', req.body);
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ error: errors.array()[0].msg });
    return;
  }

  const { email, password, nom, prenom, tel } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const visiteur = new VisiteurModel({ 
      email, 
      password: hashedPassword, 
      role: 'visiteur', 
      nom, 
      prenom,
      tel
    });
    await visiteur.save();
    res.status(201).json({ message: 'Compte créé !' });
  } catch (error) {
    res.status(500).json({ error: 'Erreur interne.' });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      res.status(401).json({ error: 'Utilisateur non trouvé !' });
      return;
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      res.status(401).json({ error: 'Mot de passe incorrect !' });
      return;
    }

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET as string,
      { expiresIn: '1h', algorithm: 'HS256' }
    );

    res.status(200).json({ userId: user._id, role: user.role, token });
  } catch (error) {
    res.status(500).json({ error: 'Erreur interne.' });
  }
};
