import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import { FiArrowUpRight } from "react-icons/fi";

import "../ui/Collection.css";


const collections = [
  { id: 1, title: "Clothing and Accessories", slug: "clothing-and-accessories", count: 10, image: "/images/collection/col-1.avif" },
  { id: 2, title: "Computers and Printers", slug: "computers-and-printers", count: 10, image: "/images/collection/col-2.avif"  },
  { id: 3, title: "Food and Gift Baskets", slug: "food-and-gift-baskets", count: 9, image: "/images/collection/col-3.avif" },
  { id: 4, title: "Furniture", slug: "furniture", count: 10, image: "/images/collection/col-4.avif"  },
  { id: 5, title: "Gift Cards and Tickets", slug: "gift-cards-and-tickets", count: 10, image: "/images/collection/col-5.avif"  },
  { id: 6, title: "Goods for Children", slug: "goods-for-children", count: 10, image: "/images/collection/col-1.avif"  },
  { id: 7, title: "Health and Beauty", slug: "health-and-beauty", count: 9, image:"/images/collection/col-6.avif"  },
  { id: 8, title: "Home and Decor", slug: "home-and-decor", count: 10, image: "/images/collection/col-1.avif"  },
  { id: 9, title: "Jewelry", slug: "jewelry", count: 10, image: "/images/collection/col-8.avif" },
  { id: 10, title: "Office Products", slug: "office-products", count: 9, image: "/images/collection/col-7.avif"  },
  { id: 11, title: "Pet Supplies", slug: "pet-supplies", count: 9, image: "/images/collection/col-3.avif" },
  { id: 12, title: "Sale", slug: "sale", count: 10, image: "/images/collection/col-1.avif"  },
  { id: 13, title: "Sport and Fitness", slug: "sport-and-fitness", count: 10, image: "/images/collection/col-7.avif"  },
];

const CollectionCard = ({ item }) => (
  <Link
    to={`/collections/${item.description}`}
    className="collection-card"
    aria-label={`${item.categoryname}, ${item.count} products`}
  >
    <div className="collection-image-box">
      <img src={item.img} alt={item.categoryname} className="collection-img" />
      <span className="collection-arrow">
        <FiArrowUpRight size={16} />
      </span>
    </div>
    <h3 className="collection-title">{item.categoryname}</h3>
    <p className="collection-count">{item.count} products</p>
  </Link>
);

const Collection = () => {
   const [ collections, setCollections] = useState([]);
    const API = "http://localhost:3000/allcat";
  
    useEffect(() => {
      async function getData() {
        const response = await axios.get(API);
        if (response.status == 200) {
          setCollections(response.data.categories);
        } else {
          console.log();
        }
      }
      getData();
    }, []);
  
    
  return (
    <section className="collection-section">
      <Container className="collection-container">
        <h2 className="collection-heading">Collections</h2>

        <Row className="g-4">
          {collections.map((item) => (
            <Col key={item.id} xs={6} md={3}>
              <CollectionCard item={item} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Collection;