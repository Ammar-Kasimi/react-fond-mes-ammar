import React, { useEffect } from 'react';
import CarteMateriel from './CarteMateriel';

const source = '/materiels.json';

export default function Catalogue() {
  // À compléter : chargement des données, recherche et affichage des cartes.

  useEffect(async () => {
    let catalogue = await fetch(source)
    if (!catalogue) { throw new Error }
    return (
      <section aria-label="Catalogue">
        <p>Catalogue à compléter. Source fournie · {source}</p>
        {catalogue.map(e => {
          
          <CarteMateriel product={e} >
            })}

          </section>
  );
  })
  
}
