import { useState } from "react";
import { Container, Row, Col, Card, Form } from "react-bootstrap";
import { Link } from "react-router-dom";
import "../ui/Cartlayout.css";

function Cartlayout({ data, title = "COLLECTION" }) {

    const [sort, setSort] = useState("featured");
    const [show, setShow] = useState(9);
    const [page, setPage] = useState(1);

    let products = [...data];

    if (sort === "low") {
        products.sort((a, b) => a.price - b.price);
    }
    else if (sort === "high") {
        products.sort((a, b) => b.price - a.price);
    }
    else if (sort === "name") {
        products.sort((a, b) => a.name.localeCompare(b.name));
    }

    const start = (page - 1) * show;
    const end = start + show;

    const displayProducts = products.slice(start, end);
    const totalPages = Math.ceil(products.length / show);

    return (
        <Container fluid className="collection-page">

            <Row>

                {/* SIDEBAR */}

                <Col lg={3} md={4} className="collection-sidebar">

                    <h6>COLLECTIONS</h6>

                    <ul className="collection-links">
                        <li>Clothing and Accessories</li>
                        <li>Computers and Printers</li>
                        <li>Food and Gift Baskets</li>
                        <li>Furniture</li>
                        <li>Gift Cards and Tickets</li>
                        <li>Goods for Children</li>
                        <li>Health and Beauty</li>
                        <li>Home and Decor</li>
                        <li>Jewelry</li>
                        <li>Office Products</li>
                    </ul>

                    <div className="filter-section">

                        <h6>SIZE</h6>

                        <div className="size-options">
                            <button>L</button>
                            <button>XL</button>
                            <button>XXL</button>
                        </div>

                    </div>

                    <div className="filter-section">

                        <h6>COLOR</h6>

                        <div className="color-options">
                            <span className="black"></span>
                            <span className="red"></span>
                            <span className="green"></span>
                            <span className="cream"></span>
                            <span className="blue"></span>
                        </div>

                    </div>

                    <div className="sidebar-banner">
                        <h5>NEW COLLECTION</h5>
                        <p>OF FASHION CLOTHES</p>
                    </div>

                </Col>


                {/* PRODUCTS SECTION */}

                <Col lg={9} md={8}>

                    <h5 className="collection-title">{title}</h5>

                    {/* TOOLBAR */}

                    <div className="collection-toolbar">

                        <div className="toolbar-left">

                            <button className="grid-btn">
                                ▦
                            </button>

                            <button className="list-btn">
                                ☷
                            </button>

                            <span>Sort by:</span>

                            <Form.Select
                                value={sort}
                                onChange={(e) => {
                                    setSort(e.target.value);
                                    setPage(1);
                                }}
                            >
                                <option value="featured">Featured</option>
                                <option value="low">Price: Low to High</option>
                                <option value="high">Price: High to Low</option>
                                <option value="name">Alphabetically</option>
                            </Form.Select>

                        </div>

                        <div className="toolbar-right">

                            <span>{products.length} items</span>

                            <span>Show:</span>

                            <Form.Select
                                value={show}
                                onChange={(e) => {
                                    setShow(Number(e.target.value));
                                    setPage(1);
                                }}
                            >
                                <option value="9">9</option>
                                <option value="12">12</option>
                                <option value="15">15</option>
                            </Form.Select>

                        </div>

                    </div>


                    {/* PRODUCT CARDS */}

                    <Row className="g-4 product-row">

                        {displayProducts.map((item) => (

                            <Col lg={4} sm={6} xs={12} key={item.id}>

                                <Card className="product-card">

                                    <div className="product-image">

                                        <img
                                            src={item.image}
                                            alt={item.name}
                                        />

                                    </div>

                                    <Card.Body>

                                        <Card.Title>
                                            {item.name}
                                        </Card.Title>

                                        <Card.Text>
                                            ₹{item.price}
                                        </Card.Text>

                                    </Card.Body>

                                </Card>

                            </Col>

                        ))}

                    </Row>


                    {/* PAGINATION */}

                    <div className="collection-pagination">

                        <span>
                            {start + 1} – {Math.min(end, products.length)}
                            {" "}product(s) of {products.length}
                        </span>

                        <div>

                            <button
                                disabled={page === 1}
                                onClick={() => setPage(page - 1)}
                            >
                                ‹ Previous
                            </button>

                            <span>{page}</span>

                            {totalPages > 1 && (
                                <button
                                    disabled={page === totalPages}
                                    onClick={() => setPage(page + 1)}
                                >
                                    Next ›
                                </button>
                            )}

                        </div>

                    </div>

                </Col>

            </Row>

        </Container>
    );
}

export default Cartlayout;
