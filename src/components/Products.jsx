import iceCream from "../assets/product-ice-cream.png";
import iceCoffee from "../assets/product-ice-coffee.png";
import milkshake from "../assets/product-milkshake.png";
import arrow from "../assets/arrow.png";

const products = [
  { title: "ICE CREAM", img: iceCream, color: "#FFB8CA" },
  { title: "ICE COFFEE", img: iceCoffee, color: "#F0D1A5" },
  { title: "MILKSHAKES", img: milkshake, color: "#C2E297" },
];

export default function Products() {
  return (
    <section className="products" id="products">
      <div className="container">
        <p className="eyebrow">100% NATURAL</p>
        <h2 className="title">PRODUCTS</h2>

        <div className="cards">
          {products.map((p) => (
            <article className="card" key={p.title} style={{ backgroundColor: p.color }}>
              <img src={p.img} alt={p.title} className="card__img" />
              <h3 className="card__title">{p.title}</h3>
              <p className="card__dots">...</p>
              <p className="card__text">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et
              </p>
              <a href="#contact" className="card__arrow">
                <img src={arrow} alt="More" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
