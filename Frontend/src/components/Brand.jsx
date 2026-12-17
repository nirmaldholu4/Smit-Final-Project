import React from "react";
import { Link } from "react-router-dom";
import "../ui/Brand.css";

const NAMES = [
    "Level Shoes",
    "GEOX",
    "SAVA",
    "Boxfresh",
    "Ahinsa Shoes",
    "Converse",
    "Lacoste",
    "Jimmy Choo",
    "Pleaser",
    "Ellie",
    "Clarks",
    "New Balance",
];

const brands = NAMES.map((name, i) => ({
    name,
    image: `/images/brand/brand_${i + 1}.png`,
}));

function Brand() {
    return (
        <section className="brand-section">
            <div className="container-fluid">

                {/* HEADING */}
                <div className="brand-heading">
                    <span></span>
                    <h2>SHOP BY BRAND</h2>
                    <span></span>
                </div>

                {/* BRAND GRID */}
                <div className="row brand-row">
                    {brands.map((brand) => (
                        <div className="col-6 col-md-3 brand-col" key={brand.name}>
                            <Link to="/collection" className="brand-item">
                                <img src={brand.image} alt={brand.name} loading="lazy" />
                            </Link>
                        </div>
                    ))}
                </div>

                {/* SEE ALL BUTTON */}
                <div className="brand-button">
                    <Link to="/collection">SEE ALL BRANDS</Link>
                </div>

            </div>
        </section>
    );
}

export default Brand;