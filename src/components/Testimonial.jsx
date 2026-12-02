import emily from "../assets/emily.png";
import dots from "../assets/dots.png";

export default function Testimonial() {
  return (
    <section className="testimonial">
      <div className="container testimonial__inner">
        <img src={emily} alt="Emily" className="testimonial__avatar" />
        <blockquote className="testimonial__quote">
          Nullam viverra consectetuer. Quisque cursus et, porttitor risus.
          Aliquam sem. In hendrerit nulla quam nunc, accumsan congue. Lorem
          ipsum primis in nibh vel risus.
        </blockquote>
        <p className="testimonial__author">Emily, Los Angeles</p>
        <img src={dots} alt="" />
      </div>
    </section>
  );
}
