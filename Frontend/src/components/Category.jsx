import React from "react";
import { Link } from "react-router-dom";
import { FaChevronUp } from "react-icons/fa";
import "../ui/Category.css";

const categories = [
    {
        image: "/images/items/p1.png",
        links: [
            "Clothing And Accessories",
            "Computers And Printers",
            "Food And Gift Baskets",
            "Furniture",
            "Gift Cards And Tickets",
            "Goods For Children",
            "Health And Beauty",
        ],
    },
    {
        image: "/images/items/p2.png",
        links: [
            "Home And Decor",
            "Jewelry",
            "Office Products",
            "Pet Supplies",
            "Sale",
            "Sport And Fitness",
            "Clothing And Accessories",
        ],
    },
    {
        image: "/images/items/p3.png",
        links: [
            "Computers And Printers",
            "Furniture",
            "Goods For Children",
            "Home And Decor",
            "Office Products",
            "Sale",
            "Sport And Fitness",
        ],
    },
    {
        image: "/images/items/p4.png",
        links: [
            "Food And Gift Baskets",
            "Furniture",
            "Gift Cards And Tickets",
            "Goods For Children",
            "Health And Beauty",
            "Home And Decor",
            "Jewelry",
        ],
    },
    {
        image: "/images/items/p5.png",
        links: [
            "Jewelry",
            "Office Products",
            "Pet Supplies",
            "Sale",
            "Sport And Fitness",
            "Clothing And Accessories",
            "Computers And Printers",
        ],
    },
    {
        image: "/images/items/p6.png",
        links: [
            "Sport And Fitness",
            "Pet Supplies",
            "Jewelry",
            "Health And Beauty",
            "Gift Cards And Tickets",
            "Food And Gift Baskets",
            "Clothing And Accessories",
        ],
    },
];

function Category() {
    const scrollTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <section className="category-section">
            <div className="container">

                {/* 2 cards per row on every screen size */}
                <div className="row category-row">
                    {categories.map((item, index) => (
                        <div className="col-6" key={item.image}>
                            <div className="category-card">

                                {/* CATEGORY IMAGE */}
                                <div className="category-image">
                                    <img
                                        src={item.image}
                                        alt={`Category ${index + 1}`}
                                        loading="lazy"
                                    />
                                </div>

                                {/* CATEGORY LINKS */}
                                <div className="category-links">
                                    {item.links.map((link) => (
                                        <Link to="/collection" key={link}>
                                            {link}
                                        </Link>
                                    ))}

                                    <Link to="/collection" className="see-all">
                                        See All
                                    </Link>
                                </div>

                            </div>
                        </div>
                    ))}
                </div>

                {/* SEE ALL BUTTON */}
                <div className="all-category-btn">
                    <Link to="/collection">SEE ALL CATEGORIES</Link>
                </div>

            </div>

            {/* BACK TO TOP */}
            <button
                className="back-to-top"
                onClick={scrollTop}
                aria-label="Back to top"
            >
                <FaChevronUp />
            </button>
        </section>
    );
}

export default Category;