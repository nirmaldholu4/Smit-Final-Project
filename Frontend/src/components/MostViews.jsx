import { useRef } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "../ui/DealsToday.css";

const ITEMS = [
  {
    id: 1,
    title: "Jack Wolfskin Men's Gecko Fleece Pullover",
    img: "/images/most-viewed/m1.png",
    price: 46.0,
  },
  {
    id: 2,
    title: "Golden State Fruit California Fruit Gift Box",
    img: "/images/most-viewed/m2.png",
    priceMin: 45.0,
    priceMax: 51.0,
  },
  {
    id: 3,
    title: "Douwe Egberts Excellent Aroma Whole Beans Coffe...",
    img: "/images/most-viewed/m3.png",
    price: 31.0,
  },
  {
    id: 4,
    title: "Cressi Pro Light Open Heel Diving Fin",
    img: "/images/most-viewed/m4.png",
    oldPrice: 65.0,
    price: 55.0,
  },
  {
    id: 5,
    title: "Sample most-viewed product with a longer name",
    img: "/images/most-viewed/m4.png",
    price: 25.0,
  },
];

const money = (n) => `$${n.toFixed(2)}`;

function Price({ item }) {
  if (item.priceMin !== undefined) {
    return (
      <span className="deal-price">
        {money(item.priceMin)} – {money(item.priceMax)}
      </span>
    );
  }
  return (
    <>
      {item.oldPrice && (
        <del className="deal-price-old me-2">{money(item.oldPrice)}</del>
      )}
      <span className="deal-price">{money(item.price)}</span>
    </>
  );
}

export default function MostViewed() {
  const trackRef = useRef(null);

  const scrollByCard = (dir) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector(".deal-card");
    const step = card ? card.getBoundingClientRect().width + 30 : 300;
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section className="deals-today container py-4" aria-labelledby="most-viewed-title">
      <h2 id="most-viewed-title" className="deals-heading text-center mb-4">
        Most-Viewed Items
      </h2>

      <div className="deals-carousel position-relative">
        <button
          type="button"
          className="deals-arrow deals-arrow-left btn p-0"
          onClick={() => scrollByCard(-1)}
          aria-label="Previous items"
        >
          <FiChevronLeft />
        </button>

        <div className="deals-track" ref={trackRef}>
          {ITEMS.map((item) => (
            <article className="deal-card" key={item.id}>
              <a href={`/product/${item.id}`} className="deal-link">
                <div className="deal-image ratio ratio-1x1">
                  <img src={item.img} alt={item.title} loading="lazy" />
                </div>
                <h3 className="deal-title">{item.title}</h3>
              </a>
              <div className="deal-price-row">
                <Price item={item} />
              </div>
            </article>
          ))}
        </div>

        <button
          type="button"
          className="deals-arrow deals-arrow-right btn p-0"
          onClick={() => scrollByCard(1)}
          aria-label="Next items"
        >
          <FiChevronRight />
        </button>
      </div>
    </section>
  );
}