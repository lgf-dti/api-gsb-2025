import { VisiteurModel } from '../../models/Visiteur';
import { ICreateVisiteur } from '../../models/interfaces/IVisiteur';

describe('visiteur Data', () => {
  let visiteurData: ICreateVisiteur;

  beforeEach(() => {
    
    visiteurData = {
      nom: 'Dupont',
      prenom: 'Marie',
      email: 'marie.dupont@test.com',
      tel: '0612345678'
    };

  });

  
  describe('Vérifie si un visiteur est junior', () => {
    test('devrait retourner true pour un visiteur junior', () => {
         // ARRANGE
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
      
    });
  });
});
