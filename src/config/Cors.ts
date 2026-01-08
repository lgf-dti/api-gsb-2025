import { CorsOptions } from 'cors';

/**
 * Configuration CORS sécurisée pour l'API
 */
export class CorsConfig {
  /**
   * Retourne la configuration CORS basée sur les variables d'environnement
   */
  public static getOptions(): CorsOptions {
    // Récupère les origines autorisées depuis les variables d'environnement
    // Par défaut, uniquement localhost en développement
    const allowedOrigins = process.env.CORS_ORIGIN
      ? process.env.CORS_ORIGIN.split(',').map(origin => origin.trim())
      : ['http://localhost:3000', 'http://localhost:4200'];

    return {
      // Fonction pour vérifier si l'origine est autorisée
      origin: (origin, callback) => {
        // Permet les requêtes sans origine (ex: Postman, curl)
        if (!origin) {
          return callback(null, true);
        }

        // Vérifie si l'origine est dans la liste des origines autorisées
        if (allowedOrigins.indexOf(origin) !== -1) {
          callback(null, true);
        } else {
          callback(new Error('Non autorisé par la politique CORS'));
        }
      },

      // Autorise l'envoi de credentials (cookies, headers d'authentification)
      credentials: true,

      // Méthodes HTTP autorisées
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],

      // Headers autorisés
      allowedHeaders: [
        'Content-Type',
        'Authorization',
        'X-Requested-With',
        'Accept',
        'Origin'
      ],

      // Headers exposés au client
      exposedHeaders: ['Content-Range', 'X-Content-Range'],

      // Durée de cache de la preflight request (en secondes)
      maxAge: 86400, // 24 heures

      // Active la réponse à la requête OPTIONS pour preflight
      preflightContinue: false,

      // Statut de succès pour OPTIONS
      optionsSuccessStatus: 204
    };
  }

  /**
   * Retourne une configuration CORS permissive pour le développement
   * À utiliser uniquement en environnement de développement
   */
  public static getDevelopmentOptions(): CorsOptions {
    return {
      origin: true, // Accepte toutes les origines en développement
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
      allowedHeaders: [
        'Content-Type',
        'Authorization',
        'X-Requested-With',
        'Accept',
        'Origin'
      ]
    };
  }
}
