import { useState } from "react";
import { useSlider } from "./useSlider";
import "./offerSlider.css";

const SITE = "https://www.couponorg.com";

const BANNERS = [
  { image: `${SITE}/uploads/sliders/6a34f59fcc6c1.png`, title: "UGREEN offers",
    href: `${SITE}/coupon/ugreen/`, color: "#3b6fd4" },
  { image: `${SITE}/uploads/sliders/6a34f85fb7a1f.png`, title: "iolo offers",
    href: `${SITE}/coupon/iolo/`, color: "#d94b4b" },
  { image: `${SITE}/uploads/sliders/6a34f74c218e5.png`, title: "Bluehost offers",
    href: "https://bluehost.sjv.io/xJE2yk", color: "#2a5bd7" },
  { image: `${SITE}/uploads/sliders/6a34ebe1ab6f6.png`, title: "Adobe offers",
    href: "https://www.adobe.com/", color: "#e59a22" },
  { image: `${SITE}/uploads/sliders/6a34f963435ff.png`, title: "Interior Define offers",
    href: `${SITE}/coupon/interiordefine/`, color: "#4d2a05" },
];

/* Image na mile to rang wala card + title dikhta hai */
function Banner({ banner }) {
  const [failed, setFailed] = useState(false);

  return (
    <a href={banner.href} className="co-offers__card" style={{ background: banner.color }}
       draggable="false">
      {failed ? (
        <span>{banner.title}</span>
      ) : (
        <img src={banner.image} alt={banner.title} draggable="false"
             onError={() => setFailed(true)} />
      )}
    </a>
  );
}

export default function OfferSlider() {
  const { index, animate, active, next, prev, goTo, pause, resume, swipe } =
    useSlider(BANNERS.length);
  const slides = [...BANNERS, ...BANNERS, ...BANNERS];

  return (
    <section className="co-offers" aria-label="Featured offers">
      <div className="co-offers__container" onMouseEnter={pause} onMouseLeave={resume}
           onFocus={pause} onBlur={resume}>
        <div className="co-offers__viewport" {...swipe}>
          <div
            className={`co-offers__track ${animate ? "" : "is-jumping"}`}
            style={{ "--co-index": index }}
          >
            {slides.map((banner, i) => (
              <div className="co-offers__slide" key={i}>
                <Banner banner={banner} />
              </div>
            ))}
          </div>
        </div>

        <button type="button" className="co-offers__arrow co-offers__arrow--prev"
                onClick={prev} aria-label="Previous offer">‹</button>
        <button type="button" className="co-offers__arrow co-offers__arrow--next"
                onClick={next} aria-label="Next offer">›</button>
      </div>

      <div className="co-offers__dots">
        {BANNERS.map((banner, i) => (
          <button
            key={banner.image}
            type="button"
            className={`co-offers__dot ${i === active ? "is-active" : ""}`}
            onClick={() => goTo(i)}
            aria-label={`Go to offer ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}