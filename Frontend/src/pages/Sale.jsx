import React, { useMemo, useState } from "react";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Pagination,
  ListGroup,
} from "react-bootstrap";
import {
  FaThLarge,
  FaThList,
  FaHeart,
  FaRegHeart,
  FaSearchPlus,
  FaShoppingCart,
  FaImage,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import "../ui/Sale.css";

const COLLECTIONS = [
  "Clothing and Accessories",
  "Computers and Printers",
  "Food and Gift Baskets",
  "Furniture",
  "Gift Cards and Tickets",
  "Goods for Children",
  "Health and Beauty",
  "Home and Decor",
  "Jewelry",
  "Office Products",
];

const SIZES = ["L", "XL", "XXL"];
const COLORS = [
  { name: "Black", hex: "#000000" },
  { name: "Red", hex: "#dc5050" },
  { name: "Green", hex: "#1f8a1f" },
  { name: "Beige", hex: "#eadcc4" },
  { name: "Blue", hex: "#3f4fd0" },
];

const PRODUCTS = [
  { id: 1, title: "Air Jordan Baby infant 3Pcs sets bodysuit layette", short: "Air Jordan Baby infant 3Pcs...", img: "/images/catalog/c-4.webp", price: [40], old: 219, miniOld: 219 },
  { id: 2, title: "1 Pair Mens Silver Oval Wedding Cufflinks Groom Son", short: "1 Pair Mens Silver Oval Wed...", img: "/images/catalog/c-1.avif", price: [7, 10] },
  { id: 3, title: "5 Piece 5.5 9.75 Inches Nesting Mixing Bowl Set", short: "5 Piece 5.5 9.75 Inches Nes...", img: "/images/catalog/c-7.webp", price: [10, 14], miniOld: 185 },
  { id: 4, title: "Alka seltzer Original Effervescent Tablets 72 Count", img: "/images/catalog/c-10.webp", price: [6, 9] },
  { id: 5, title: "Antica Formula Carpano Vermouth 1L", img: "/images/catalog/c-14.webp", price: [12, 14] },
  { id: 6, title: "Canon PowerShot ELPH 340 HS 16MP Digital Camera", img: "/images/catalog/c-9.webp", price: [165, 180] },
  { id: 7, title: "Chef'n Buttercup Butter Maker", img: "/images/catalog/c-18.webp", price: [12, 14] },
  { id: 8, title: "Cressi Pro Light Open Heel Diving Fin", img: "/images/catalog/c-16.webp", price: [55], old: 65 },
  { id: 9, title: "Golden State Fruit California Fruit Gift Box", img: "/images/catalog/c-17.webp", price: [45, 51], variant: true },
  { id: 10, title: "Sample Sale Product", img: "/images/catalog/c-11.webp", price: [20] },
];

const money = (n) => `$${n.toFixed(2)}`;
const priceText = (p) =>
  p.price.length === 2
    ? `${money(p.price[0])} – ${money(p.price[1])}`
    : money(p.price[0]);

function ProductImage({ src, alt }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="sale-img-box">
      {failed || !src ? (
        <FaImage size={48} className="text-secondary opacity-50" />
      ) : (
        <img src={src} alt={alt} onError={() => setFailed(true)} />
      )}
    </div>
  );
}

function ProductCard({ product, listView, wished, onWish }) {
  const content = (
    <>
      <div className="sale-card-media position-relative">
        <ProductImage src={product.img} alt={product.title} />
        <div className="sale-card-actions">
          <button type="button" className="sale-icon-btn" aria-label="Add to wishlist" onClick={() => onWish(product.id)}>
            {wished ? <FaHeart color="#dc3545" /> : <FaRegHeart />}
          </button>
          <button type="button" className="sale-icon-btn" aria-label="Quick view">
            <FaSearchPlus />
          </button>
        </div>
      </div>
      <div className="sale-card-body">
        <a href="#!" className="sale-title">{product.title}</a>
        <div className="sale-price">
          {product.old && <del className="text-muted me-2">{money(product.old)}</del>}
          <span>{priceText(product)}</span>
        </div>
        {product.variant && (
          <button type="button" className="sale-variant-btn">
            <FaShoppingCart className="me-2" />
            Choose variant
          </button>
        )}
      </div>
    </>
  );

  return listView ? (
    <div className="d-flex gap-4 mb-4 sale-list-item">{content}</div>
  ) : (
    <div className="sale-grid-item">{content}</div>
  );
}

export default function Sale() {
  const [view, setView] = useState("grid");
  const [sort, setSort] = useState("featured");
  const [perPage, setPerPage] = useState(9);
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(null);
  const [color, setColor] = useState(null);
  const [wishlist, setWishlist] = useState([]);

  const sorted = useMemo(() => {
    const list = [...PRODUCTS];
    const low = (p) => p.price[0];
    switch (sort) {
      case "price-asc": return list.sort((a, b) => low(a) - low(b));
      case "price-desc": return list.sort((a, b) => low(b) - low(a));
      case "title-asc": return list.sort((a, b) => a.title.localeCompare(b.title));
      case "title-desc": return list.sort((a, b) => b.title.localeCompare(a.title));
      default: return list;
    }
  }, [sort]);

  const total = sorted.length;
  const pages = Math.max(1, Math.ceil(total / perPage));
  const start = (page - 1) * perPage;
  const visible = sorted.slice(start, start + perPage);

  const toggleWish = (id) =>
    setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));
  const goTo = (p) => setPage(Math.min(Math.max(1, p), pages));

  return (
    <div className="sale-page py-4">
      <Container fluid="xl">
        <h2 className="sale-heading text-center mb-4">SALE</h2>

        <Row>
          {/* Sidebar */}
          <Col lg={3} className="mb-4">
            <h6 className="sale-side-title">COLLECTIONS</h6>
            <ListGroup variant="flush" className="mb-5">
              {COLLECTIONS.map((c) => (
                <ListGroup.Item key={c} action href="#!" className="sale-collection border-0 px-0 py-2">
                  {c}
                </ListGroup.Item>
              ))}
            </ListGroup>

            <h6 className="sale-side-title">SIZE</h6>
            <div className="d-flex gap-2 mb-5">
              {SIZES.map((s) => (
                <button key={s} type="button" className={`sale-size ${size === s ? "active" : ""}`} onClick={() => setSize(size === s ? null : s)}>
                  {s}
                </button>
              ))}
            </div>

            <h6 className="sale-side-title">COLOR</h6>
            <div className="d-flex gap-2 mb-5">
              {COLORS.map((c) => (
                <button
                  key={c.hex}
                  type="button"
                  title={c.name}
                  aria-label={c.name}
                  className={`sale-swatch ${color === c.hex ? "active" : ""}`}
                  style={{ background: c.hex }}
                  onClick={() => setColor(color === c.hex ? null : c.hex)}
                />
              ))}
            </div>

            <div className="sale-banner mb-5">
              <div className="sale-banner-text">
                NEW COLLECTION
                <br />
                OF FASHION CLOTHES
              </div>
           
            </div>

            <h6 className="sale-side-title">PRODUCTS</h6>
            {PRODUCTS.slice(0, 3).map((p) => (
              <div key={p.id} className="d-flex align-items-center gap-3 mb-4">
                <div className="sale-mini-img">
                  <ProductImage src={p.img} alt={p.title} />
                </div>
                <div>
                  <div className="sale-mini-title">{p.short}</div>
                  <div className="sale-mini-price mb-2">
                    {money(p.price[0])}
                    {p.miniOld && <del className="ms-1 text-muted">{money(p.miniOld)}</del>}
                  </div>
                  <Button size="sm" className="sale-view-btn">VIEW</Button>
                </div>
              </div>
            ))}
          </Col>

          {/* Main */}
          <Col lg={9}>
            <div className="sale-toolbar d-flex flex-wrap align-items-center gap-3 mb-4 p-2">
              <button type="button" className={`sale-view-toggle ${view === "grid" ? "active" : ""}`} onClick={() => setView("grid")} aria-label="Grid view">
                <FaThLarge />
              </button>
              <button type="button" className={`sale-view-toggle ${view === "list" ? "active" : ""}`} onClick={() => setView("list")} aria-label="List view">
                <FaThList />
              </button>

              <div className="d-flex align-items-center gap-2">
                <label htmlFor="sort" className="text-muted small mb-0">Sort by:</label>
                <Form.Select id="sort" size="sm" value={sort} onChange={(e) => setSort(e.target.value)} className="sale-select">
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price, low to high</option>
                  <option value="price-desc">Price, high to low</option>
                  <option value="title-asc">Title, A–Z</option>
                  <option value="title-desc">Title, Z–A</option>
                </Form.Select>
              </div>

              <div className="ms-auto d-flex align-items-center gap-3">
                <span className="small">{total} items</span>
                <div className="d-flex align-items-center gap-2">
                  <label htmlFor="show" className="text-muted small mb-0">Show:</label>
                  <Form.Select
                    id="show"
                    size="sm"
                    value={perPage}
                    onChange={(e) => { setPerPage(Number(e.target.value)); setPage(1); }}
                    className="sale-select sale-select-sm"
                  >
                    {[3, 6, 9, 12].map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </Form.Select>
                </div>
              </div>
            </div>

            {view === "grid" ? (
              <Row xs={1} sm={2} md={3} className="g-4">
                {visible.map((p) => (
                  <Col key={p.id}>
                    <ProductCard product={p} wished={wishlist.includes(p.id)} onWish={toggleWish} />
                  </Col>
                ))}
              </Row>
            ) : (
              <div>
                {visible.map((p) => (
                  <ProductCard key={p.id} product={p} listView wished={wishlist.includes(p.id)} onWish={toggleWish} />
                ))}
              </div>
            )}

            <div className="sale-footer d-flex justify-content-between align-items-center mt-5 px-3 py-2">
              <span className="small">
                {start + 1} – {Math.min(start + perPage, total)} product(s) of {total}
              </span>
              <Pagination size="sm" className="mb-0 sale-pagination">
                <Pagination.Prev disabled={page === 1} onClick={() => goTo(page - 1)}>
                  <FaChevronLeft size={10} className="me-1" />
                  Previous
                </Pagination.Prev>
                {Array.from({ length: pages }, (_, i) => (
                  <Pagination.Item key={i + 1} active={page === i + 1} onClick={() => goTo(i + 1)}>
                    {i + 1}
                  </Pagination.Item>
                ))}
                <Pagination.Next disabled={page === pages} onClick={() => goTo(page + 1)}>
                  Next
                  <FaChevronRight size={10} className="ms-1" />
                </Pagination.Next>
              </Pagination>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}