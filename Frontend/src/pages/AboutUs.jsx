import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaSearch, FaTruck, FaRegThumbsUp, FaUser } from "react-icons/fa";
import "../ui/AboutUs.css";

const EVENTS = [
  {
    id: 1,
    icon: <FaSearch />,
    title: "Icon block with text",
    text: "We think about the convenience of your choice. Our products are supplied with star rating that should help hesitant buyers to take a decision. What’s more, you can search our site if you know exactly what you are looking for or use a bunch of different filters that will considerably save your time and efforts.",
  },
  {
    id: 2,
    icon: <FaTruck />,
    title: "Delivery to all regions",
    text: "We deliver our goods worldwide. No matter where you live, your order will be shipped in time and delivered right to your door or to any other location you have stated. The packages are handled with utmost care, so the ordered products will be handed to you safe and sound, just like you expect them to be.",
  },
  {
    id: 3,
    icon: <FaRegThumbsUp />,
    title: "The highest quality of products",
    text: "We guarantee the highest quality of the products we sell. Several decades of successful operation and millions of happy customers let us feel certain about that. Besides, all items we sell pass thorough quality control, so no characteristics mismatch can escape the eye of our professionals.",
  },
];

const TEAM = [
  { id: 1, name: "John Doe", img: "/images/about/a-1.avif", text: "Senior salesman with 15 years of experience. He knows everything about the products he offers." },
  { id: 2, name: "Jessica Priston", img: "/images/about/a-2.avif", text: "Mega positive shop assistant always ready to help you make the right choice and charm you with a smile." },
  { id: 3, name: "Sam Kromstain", img: "/images/about/a-3.avif", text: "Wholesale manager. Contact him if you want to buy a batch of the products offered at our store." },
  { id: 4, name: "Edna Barton", img: "/images/about/a-4.avif", text: "Quality control manager. Her mission is to check the products we ship and settle quality issues if any." },
];

const TESTIMONIALS = [
  {
    id: 1,
    author: "Mary Taba",
    text: "Guys, you rock! Made a purchase at your store recently. The order has been shipped and delivered on time. The quality is superb! The price is quite reasonable. Told all my friends about your excellent service and the variety of choice. I think I’ll be your loyal customer in future as well. I wish your store many more years of prosperity.",
  },
  {
    id: 2,
    author: "Virginia Ubert",
    text: "Thank you again and again! I have experienced the fastest support ever. My order arrived on my door step the following day. Your team is always, friendly and very helpful. You managed to exceed my expectations!",
  },
];

function TeamPhoto({ src, alt }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="about-photo">
      {failed || !src ? (
        <FaUser size={64} className="about-photo-fallback" />
      ) : (
        <img src={src} alt={alt} onError={() => setFailed(true)} />
      )}
    </div>
  );
}

export default function AboutUs() {
  return (
    <div className="about-page py-4">
      <Container fluid="xl">
        <h2 className="about-page-title text-center">ABOUT US</h2>

        <section className="about-section">
          <h3 className="about-heading">
            Catering to your requirements, handling your needs with care
          </h3>
          <p className="about-text">
            Our store is more than just another average online retailer. We sell
            not only top quality products, but give our customers a positive
            online shopping experience. Forget about struggling to do everything
            at once: taking care of the family, running your business, walking
            your dog, cleaning the house, doing the shopping, etc. Purchase the
            goods you need every day or just like in a few clicks or taps,
            depending on the device you use to access the Internet. We work to
            make your life more enjoyable.
          </p>
        </section>

        <section className="about-section">
          <h3 className="about-heading">Store events</h3>
          <Row className="g-4 text-center">
            {EVENTS.map((e) => (
              <Col md={4} key={e.id}>
                <div className="about-icon-circle" aria-hidden="true">{e.icon}</div>
                <h4 className="about-event-title">{e.title}</h4>
                <p className="about-text about-event-text">{e.text}</p>
              </Col>
            ))}
          </Row>
        </section>

        <section className="about-section">
          <h3 className="about-heading">Our team</h3>
          <Row xs={1} sm={2} lg={4} className="g-4">
            {TEAM.map((m) => (
              <Col key={m.id}>
                <TeamPhoto src={m.img} alt={m.name} />
                <h4 className="about-member-name">{m.name}</h4>
                <p className="about-text">{m.text}</p>
              </Col>
            ))}
          </Row>
        </section>

        <section className="about-section">
          <h3 className="about-heading">Testimonials</h3>
          {TESTIMONIALS.map((t) => (
            <blockquote className="about-quote" key={t.id}>
              <p className="about-quote-text">{t.text}</p>
              <footer className="about-quote-author">— {t.author}</footer>
            </blockquote>
          ))}
        </section>
      </Container>
    </div>
  );
}