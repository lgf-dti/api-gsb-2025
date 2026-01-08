import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';

/**
 * Middleware qui vérifie les erreurs de validation
 */
export const dataValidation = (req: Request, res: Response, next:  NextFunction): void => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    res.status(400).json({
      success: false,
      message: 'Données invalides',
      errors: errors.array()
    });
    return;
  }

  next();
};