import { VisiteurModel } from '../../models/Visiteur';
import { ICreateVisiteur } from '../../models/interfaces/IVisiteur';

describe('visiteur Data', () => {
  let visiteurData: ICreateVisiteur;

  beforeEach(() => {

    visiteurData = {
      nom: 'Dupont',
      prenom: 'Marie',
      password: 'password123',
      email: 'marie.dupont@test.com',
      tel: '0612345678'
    };

  });


  describe('Vérifie si un visiteur est junior', () => {
    test('devrait retourner true pour un visiteur junior', () => {
      // ARRANGE
      // Date d'embauche simulée : il y a exactement 6 mois
      // Calcul : 6 mois × 30 jours × 24h × 60min × 60sec × 1000ms = 15 552 000 ms
      const visiteurJunior = new VisiteurModel({
        ...visiteurData,
        dateEmbauche: new Date(Date.now() - 6 * 30 * 24 * 60 * 60 * 1000)
      });

      // ACT
      const result = visiteurJunior.isJunior();

      // ASSERT
      expect(result).toBe(true);
    });

    test('devrait retourner false pour un visiteur non-junior', () => {

      // ARRANGE
      // Date d'embauche simulée : il y a exactement 24 mois
      // Calcul : 24 mois × 30 jours × 24h × 60min × 60sec × 1000ms = 62 208 000 ms
      const visiteurJunior = new VisiteurModel({
        ...visiteurData,
        dateEmbauche: new Date(Date.now() - 24 * 30 * 24 * 60 * 60 * 1000)
      });

      // ACT
      const result = visiteurJunior.isJunior();

      // ASSERT
      expect(result).toBe(false);
    });
  });
});
