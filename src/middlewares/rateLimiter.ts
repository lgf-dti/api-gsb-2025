import rateLimit, { RateLimitRequestHandler } from 'express-rate-limit';

/**
 * Rate  - Pour toutes les routes
 * 5 requêtes / 30 sec /  IP
 */
export const requestLimiter: RateLimitRequestHandler = rateLimit({
  windowMs: 30 * 1000,  // 30 seconds
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Trop de requêtes depuis cette adresse IP, veuillez réessayer après 30 secondes.',
    retryAfter: 30 // secondes
  },
  // Skip le rate limiting pour certaines IPs (ex: monitoring interne)
  skip: (req) => {
    const trustedIPs = process.env.TRUSTED_IPS?.split(',') || [];
    return trustedIPs.includes(req.ip || '');
  }
});