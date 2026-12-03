/** Repère de prix au kilo (ou au litre) pour un ingrédient, calculé sur des relevés réels. */
export type PriceReference = { ingredientId: string; perKilo: number; count: number; latest: string; stores: string[]; origin: 'open-prices' }

/** Contrat commun : une autre API de prix n'a qu'à le respecter. */
export interface PriceProvider {
  enabled(): boolean
  reference(ingredientId: string): Promise<PriceReference | undefined>
}
