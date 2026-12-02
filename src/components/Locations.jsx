import bg from "../assets/bg-locations.png";

const locations = [
  { tag: "CAFE", city: "Chicago", color: "#F0D1A5" },
  { tag: "FOOD TRUCK", city: "Los Angeles", color: "#C2E297" },
  { tag: "CAFE", city: "New York", color: "#F0D1A5" },
];

export default function Locations() {
  return (
    <section
      className="locations"
      id="contact"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="container">
        <div className="locations__grid">
          {locations.map((l) => (
            <article className="location" key={l.city}>
              <span className="location__tag" style={{ backgroundColor: l.color }}>
                {l.tag}
              </span>
              <h3 className="location__city">{l.city}</h3>
              <p className="location__text">
                Fusce ut velit laoreet, tempus arcu molestie vulputate
              </p>
              <hr />
              <p className="location__hours">
                Monday - Friday <span>06:00 AM - 10:00 PM</span>
              </p>
              <p className="location__hours">
                Saturday - Sunday <span>08:00 AM - 16:00 PM</span>
              </p>
              <hr />
              <p className="location__contact">
                +61(0) 383 766 284 noreply@envato.com
              </p>
            </article>
          ))}
        </div>

        <div className="locations__buttons">
          <a href="#contact" className="btn btn--light btn--border">
            Franchise &gt;
          </a>
          <a href="#contact" className="btn btn--dark">
            Our Locations &gt;
          </a>
        </div>
      </div>
    </section>
  );
}
