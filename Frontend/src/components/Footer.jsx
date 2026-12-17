import { useEffect, useState } from "react";
import { FiChevronUp } from "react-icons/fi";
import "../ui/Footer.css";

const categories = [
  "Clothing and Accessories",
  "Computers and Printers",
  "Food and Gift Baskets",
  "Furniture",
  "Gift Cards and Tickets",
  "Goods for Children",
  "Health and Beauty",
  "Home and Decor",
];

const information = [
  "About Us",
  "Catalog",
  "Contact Us",
  "Collections",
  "Password",
  "Privacy Policy",
  "Blog",
];

const account = [
  "My Account",
  "Log in",
  "My Addresses",
  "My Orders",
  "Password",
  "Contact Us",
  "Latest News",
];

function FooterColumn({ title, links }) {
  return (
    <div className="footer__col">
      <h3 className="footer__heading">{title}</h3>
      <ul className="footer__list">
        {links.map((text) => (
          <li key={text}>
            <a href="#">{text}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const [email, setEmail] = useState("");
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Subscribed:", email);
    setEmail("");
  };

  return (
    <footer className="footer">
      {/* Subscribe bar */}
      <div className="footer__subscribe">
        <div className="footer__subscribe-inner">
          <p className="footer__subscribe-text">
            Subscribe to our emails for coupons, deals and more
          </p>
          <form className="footer__form" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>

      {/* Links */}
      <div className="footer__main">
        <div className="footer__col footer__about">
          <h3 className="footer__heading">About our company</h3>
          <p>
            What can be more convenient than having all the assortment of
            any-type-of-products in one place? When you don't have to dash to
            different shops looking for a specific brand, whether it is a
            bathroom cleaner or an activity tracker. All-in-one-shop, this is a
            way to save your time and money.
          </p>
        </div>

        <FooterColumn title="Categories" links={categories} />
        <FooterColumn title="Information" links={information} />
        <FooterColumn title="My Account" links={account} />
      </div>

      {/* Scroll to top */}
      <button
        type="button"
        aria-label="Scroll to top"
        className={`footer__top ${showTop ? "is-visible" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <FiChevronUp />
      </button>
    </footer>
  );
}