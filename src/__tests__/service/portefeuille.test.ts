jest.mock('../../models/Portefeuille');

import { PortefeuilleService } from '../../services/Portefeuille';
import { PortefeuilleModel } from '../../models/Portefeuille';

describe('Vérifier le nombre de praticiens du portefeuille', () => {
  test('retourne 2 pour un visiteur avec 2 praticiens', async () => {
    // ARRANGE
    const portefeuilleService = new PortefeuilleService();
    const visiteurId = '507f1f77bcf86cd799439011';
    const expectedCount = 2;

    (PortefeuilleModel.countDocuments as jest.Mock).mockResolvedValue(expectedCount);

    // ACT
    const result = await portefeuilleService.countPraticiensPortefeuilleByVisiteur(visiteurId);

    // ASSERT
    expect(result).toBe(expectedCount);
    expect(PortefeuilleModel.countDocuments).toHaveBeenCalledWith({ visiteur: visiteurId });
  });

   test('retourne 5 pour un visiteur avec 5 praticiens actifs', async () => {
    // ARRANGE
    const portefeuilleService = new PortefeuilleService();
    const visiteurId = '507f1f77bcf86cd799439011';
    const expectedCount = 5;

    (PortefeuilleModel.countDocuments as jest.Mock).mockResolvedValue(expectedCount);

    // ACT
    const result = await portefeuilleService.countPraticiensActifsPortefeuilleByVisiteur(visiteurId);

    // ASSERT
    expect(result).toBe(expectedCount);
    expect(PortefeuilleModel.countDocuments).toHaveBeenCalledWith({ visiteur: visiteurId, dateFinSuivi: null });
  });
});