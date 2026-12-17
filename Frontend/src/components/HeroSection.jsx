import React, { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import "../ui/HeroSection.css";

function HeroSection() {

    const [currentIndex, setCurrentIndex] = useState(0);

    const slides = [
        "/images/deals/pic-1.png",
        "/images/deals/pic-2.png",
        "/images/deals/pic-3.png",
        "/images/deals/pic-4.png",
        "/images/deals/pic-5.png"
    ];

    const prevSlide = () => {
        setCurrentIndex((prev) =>
            prev === 0 ? slides.length - 1 : prev - 1
        );
    };

    const nextSlide = () => {
        setCurrentIndex((prev) =>
            prev === slides.length - 1 ? 0 : prev + 1
        );
    };

    return (
        <section className="hero-section">

            <div className="container">

                <div className="hero-banner">

                    <div className="row align-items-center">

                        {/* LEFT CONTENT */}
                        <div className="col-lg-6 col-md-6">

                            <div className="hero-content">

                                <h1>
                                    We Ship Over 45
                                    <br />
                                    Million Products
                                    <br />
                                    Worldwide
                                </h1>

                                <Link to="/collection" className="shop-btn">
                                    SHOP NOW
                                </Link>

                            </div>

                        </div>

                        {/* RIGHT IMAGE */}
                        <div className="col-lg-6 col-md-6">

                            <div className="hero-image">

                                <img
                                    src={slides[currentIndex]}
                                    alt={`Slide ${currentIndex + 1}`}
                                    key={currentIndex}
                                />

                            </div>

                        </div>

                    </div>

                    {/* SLIDER BUTTONS */}
                    <div className="hero-arrows">

                        <button
                            type="button"
                            onClick={prevSlide}
                        >
                            <FaChevronLeft />
                        </button>

                        <button
                            type="button"
                            onClick={nextSlide}
                        >
                            <FaChevronRight />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default HeroSection;