import apollo from '../../assets/apollo-hero.png';
import athena from '../../assets/cutouts/athena.png';
import james from '../../assets/james-hero.png';
import jessie from '../../assets/jessie-hero.png';
import petrel from '../../assets/petrel-hero.png';
import proton from '../../assets/cutouts/proton.png';
import './petrel-cutout.css';

const team = [
  ['Jessie', jessie],
  ['Petrel', petrel],
  ['Athena', athena],
  ['Apollo', apollo],
  ['Proton', proton],
  ['James', james],
];

export function RocketTeam() {
  return (
    <section className="team-stage" id="equipe" aria-labelledby="equipe-titulo">
      <div className="container">
        <h2 id="equipe-titulo">Equipe Rocket</h2>
        <ul className="rocket-team">
          {team.map(([name, image]) => (
            <li key={name}>
              <figure>
                <div className="team-portrait">
                  <img className={name === 'Petrel' ? 'petrel-cutout' : undefined} src={image} alt="" loading="lazy" />
                </div>
                <figcaption>{name}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
