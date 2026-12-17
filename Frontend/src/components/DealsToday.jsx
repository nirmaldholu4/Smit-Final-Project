import { useRef } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "../ui/DealsToday.css";

const DEALS = [
  {
    id: 1,
    title: "Air Jordan Baby infant 3Pcs sets bodysuit layet...",
    img: "/images/items/p1.png",
    oldPrice: 219.0,
    price: 40.0,
  },
  {
    id: 2,
    title: "5 Piece 5.5 9.75 Inches Nesting Mixing Bowl Set",
    img: "/images/items/p5.png",
    priceMin: 10.0,
    priceMax: 14.0,
  },
  {
    id: 3,
    title: "Alexander McQueen 344023BUK0O 2305",
    img: "/images/items/p3.png",
    price: 299.0,
  },
  {
    id: 4,
    title: "Alka seltzer Original Effervescent Tablets 72 C...",
    img: "/images/items/p4.png",
    priceMin: 6.0,
    priceMax: 9.0,
  },
  {
    id: 5,
    title: "Sample deal item five with a longer product name",
    img: "/images/items/p7.png",
    oldPrice: 80.0,
    price: 55.0,
  },
];

const money = (n) => `$${n.toFixed(2)}`;

function Price({ deal }) {
  if (deal.priceMin !== undefined) {
    return (
      <span className="deal-price">
        {money(deal.priceMin)} – {money(deal.priceMax)}
      </span>
    );
  }
  return (
    <>
      {deal.oldPrice && (
        <del className="deal-price-old me-2">{money(deal.oldPrice)}</del>
      )}
      <span className="deal-price">{money(deal.price)}</span>
    </>
  );
}

export default function DealsToday() {
  const trackRef = useRef(null);

  const scrollByCard = (dir) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector(".deal-card");
    const step = card ? card.getBoundingClientRect().width + 30 : 300;
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section className="deals-today container py-4" aria-labelledby="deals-title">
      <h2 id="deals-title" className="deals-heading text-center mb-4">
        Today&apos;s Deals
      </h2>

      <div className="deals-carousel position-relative">
        <button
          type="button"
          className="deals-arrow deals-arrow-left btn p-0"
          onClick={() => scrollByCard(-1)}
          aria-label="Previous deals"
        >
          <FiChevronLeft />
        </button>

        <div className="deals-track" ref={trackRef}>
          {DEALS.map((deal) => (
            <article className="deal-card" key={deal.id}>
              <a href={`/product/${deal.id}`} className="deal-link">
                <div className="deal-image ratio ratio-1x1">
                  <img src={deal.img} alt={deal.title} loading="lazy" />
                </div>
                <h3 className="deal-title">{deal.title}</h3>
              </a>
              <div className="deal-price-row">
                <Price deal={deal} />
              </div>
            </article>
          ))}
        </div>

        <button
          type="button"
          className="deals-arrow deals-arrow-right btn p-0"
          onClick={() => scrollByCard(1)}
          aria-label="Next deals"
        >
          <FiChevronRight />
        </button>
      </div>
    </section>
  );
}