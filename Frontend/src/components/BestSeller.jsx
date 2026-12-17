import { useRef } from "react";
import { Link } from "react-router-dom";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { FaTruck } from "react-icons/fa";
import "../ui/BestSeller.css";

const PRODUCTS = [
    {
        id: 1,
        title: "Burt's Bees Baby Bee Getting Started Gift Set",
        img: "/images/best/best-1.webp",
        price: 12.0,
    },
    {
        id: 2,
        title: "Celtic Cross iPhone 6 Case Eco Friendly Bamboo ...",
        img: "/images/best/best-2.webp",
        price: 22.0,
    },
    {
        id: 3,
        title: "Chef'n Buttercup Butter Maker",
        img: "/images/best/best-3.webp",
        priceMin: 12.0,
        priceMax: 14.0,
    },
    {
        id: 4,
        title: "Cressi Pro Light Open Heel Diving Fin",
        img: "/images/best/best-4.webp",
        oldPrice: 65.0,
        price: 55.0,
    },
    {
        id: 5,
        title: "Sample best seller with a longer product name",
        img: "/images/best/best-5.png",
        price: 30.0,
    },
];

const money = (n) => `$${n.toFixed(2)}`;

function Price({ item }) {
    if (item.priceMin !== undefined) {
        return (
            <span className="bsl-price">
                {money(item.priceMin)} – {money(item.priceMax)}
            </span>
        );
    }
    return (
        <>
            {item.oldPrice && (
                <del className="bsl-price-old me-2">{money(item.oldPrice)}</del>
            )}
            <span className="bsl-price">{money(item.price)}</span>
        </>
    );
}

function BestSaller() {
    const trackRef = useRef(null);

    const scrollByCard = (dir) => {
        const track = trackRef.current;
        if (!track) return;
        const card = track.querySelector(".bsl-card");
        const step = card ? card.getBoundingClientRect().width + 30 : 300;
        track.scrollBy({ left: dir * step, behavior: "smooth" });
    };

    return (
        <section className="bsl-section" aria-labelledby="bsl-title">
            <div className="container">

                {/* HEADING */}
                <h2 id="bsl-title" className="bsl-heading">
                    Best sellers in sport shoes category
                </h2>

                {/* CAROUSEL */}
                <div className="bsl-carousel">
                    <button
                        type="button"
                        className="bsl-arrow bsl-arrow-left"
                        onClick={() => scrollByCard(-1)}
                        aria-label="Previous products"
                    >
                        <FiChevronLeft />
                    </button>

                    <div className="bsl-track" ref={trackRef}>
                        {PRODUCTS.map((item) => (
                            <article className="bsl-card" key={item.id}>
                                <Link to={`/product/${item.id}`} className="bsl-link">
                                    <div className="bsl-image">
                                        <img src={item.img} alt={item.title} loading="lazy" />
                                    </div>
                                    <h3 className="bsl-title">{item.title}</h3>
                                </Link>
                                <div className="bsl-price-row">
                                    <Price item={item} />
                                </div>
                            </article>
                        ))}
                    </div>

                    <button
                        type="button"
                        className="bsl-arrow bsl-arrow-right"
                        onClick={() => scrollByCard(1)}
                        aria-label="Next products"
                    >
                        <FiChevronRight />
                    </button>
                </div>

                {/* BANNERS */}
                <div className="bsl-banners">

                    <Link to="/collection" className="bsl-banner bsl-delivery">
                        <div className="bsl-banner-text">
                            <strong>Free 2-Day Delivery On Millions Of Items</strong>
                            <span>On orders of $35 or more</span>
                        </div>
                        <img
                            src="/images/best/best-6.jpg"
                            alt=""
                            aria-hidden="true"
                            loading="lazy"
                        />
                    </Link>

                    <Link to="/collection" className="bsl-banner bsl-pickup">
                        <div className="bsl-banner-text">
                            <strong>Fast Store Pickup.</strong>
                            <span>Ready in one hour.</span>
                        </div>
                        <FaTruck className="bsl-truck" aria-hidden="true" />
                    </Link>

                </div>

            </div>
        </section>
    );
}

export default BestSaller;