import how from "../assets/how.png";
import bg from "../assets/bg-how.png";
import icon1 from "../assets/icon1.png";
import icon2 from "../assets/icon2.png";
import icon3 from "../assets/icon3.png";

const stats = [
  { icon: icon1, value: "721" },
  { icon: icon2, value: "16KG" },
  { icon: icon3, value: "84" },
];

export default function HowItsMade() {
  return (
    <section className="how" id="how" style={{ backgroundImage: `url(${bg})` }}>
      <div className="container">
        <div className="how__head">
          <p className="eyebrow">TRADITION AND LOVE</p>
          <h2 className="title">HOW IT’S MADE?</h2>
        </div>

        <div className="how__grid">
          <img src={how} alt="" className="how__img" />
          <div className="how__text">
            <p className="how__lead">
              Fusce ut velit laoreet, tempus arcu eu, molestie tortor. Nam vel
              justo cursus, faucibus lorem eget, egestas eros. Maecenas eleifend
              erat at justo fringilla.
            </p>
            <p className="how__muted">
              Curabitur lacinia enim at ex blandit, vel pellentesque odio
              elementum. Mauris rhoncus orci in imperdiet placerat. Vestibulum
              euismod nisl suscipit ligula volutpat, a feugiat urna maximus.
              Cras massa nibh, tincidunt. Aliquam erat volutpat. Aenean
              accumsan.
            </p>
            <a href="#contact" className="btn btn--light">
              Read more &gt;
            </a>
          </div>
        </div>

        <div className="stats" id="stats">
          {stats.map((s) => (
            <div className="stat" key={s.value}>
              <img src={s.icon} alt="" />
              <h3>{s.value}</h3>
              <p>Aliquam ac dui vel dui vulputate consectetur. Mauris massa.</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
