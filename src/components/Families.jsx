import React from 'react';
import { weddingData } from '../data/weddingData';

export default function Families() {
  return (
    <section id="families">
      <p className="eyebrow">With Immense Joy</p>
      <p className="lede">
        "The love was divine, the journey was beautiful, and now it's time to begin a new chapter together".
      </p>
      <div className="families-grid">
        <div>
          <p className="fam-role">Groom</p>
          <p className="fam-name">{weddingData.groom.name}</p>
          <p
            className="fam-parents"
            dangerouslySetInnerHTML={{
              __html: weddingData.groom.parents
                .replace(/&/g, '&amp;')
                .replace(/\n/g, '<br/>')
            }}
          />
          <p className="fam-addr">
            {weddingData.groom.address}
            <br />
            Ph: {weddingData.groom.phone}
          </p>
        </div>
        <div className="sep" />
        <div>
          <p className="fam-role">Bride</p>
          <p className="fam-name">{weddingData.bride.name}</p>
          <p
            className="fam-parents"
            dangerouslySetInnerHTML={{
              __html: weddingData.bride.parents
                .replace(/&/g, '&amp;')
                .replace(/\n/g, '<br/>')
            }}
          />
          <p className="fam-addr">{weddingData.bride.address}</p>
        </div>
      </div>
    </section>
  );
}
