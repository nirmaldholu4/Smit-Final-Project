import "../ui/Blog.css";

const categories = [
  "Food and Gift Baskets", "Furniture", "Gift Cards and Tickets", "Goods for Children",
  "Health and Beauty", "Home and Decor", "Jewelry", "Computers and Printers",
  "Office Products", "Pet Supplies",
];

const tags = [
  "Accessories", "Clothing", "Computers", "Food", "Furniture", "Gift Baskets",
  "Health and Beauty", "Home and Decor", "Jewelry", "Office Products",
  "Pet Supplies", "Sport and Fitness",
];

const posts = [
  {
    title: "Improve your business and save your time for being w...",
    image: "/images/blog/b-1.avif",
    comments: 0,
    text: "Thanks to an English entrepreneur Michael Aldrich who invented online shopping in 1979, you don’t necessarily have to do it. Now shopping online is easier than ever - you sit back, relax, pick the items you like and order them. Let’s see on which exactly products you can save your money: electronics, movies, books, furniture, auto & home improvement, pharmacy, crafts. Also you save on food, pet products, toys, games and party supplies. Apart from that, you can pay less...",
  },
  {
    title: "We are glad you have chosen our Wholesale Store to f...",
    image: "/images/blog/b-2.avif",
    comments: 2,
    text: "What can be more convenient than having all the assortment of any-type-of-products in one place? When you don’t have to dash to different shops looking for a specific brand, whether it is a bathroom cleaner or an activity tracker. All-in-one-shop, this is a way to save your time and money. Although you must already have an objection to it: what about those hour-length lines when you’ve bought household stuff for 2 months in advance, saved money, but still waste time...",
  },
  {
    title: "All-in-one-shop, this is a way to save your time and...",
    image: "/images/blog/b-3.avif",
    comments: 0,
    text: "Now shopping online is easier than ever - you sit back, relax, pick the items you like and order them What can be more convenient than having all the assortment of any-type-of-products in one place? When you don’t have to dash to different shops looking for a specific brand, whether it is a bathroom cleaner or an activity tracker. All-in-one-shop, this is a way to save your time and money. Although you must already have an objection to it: what...",
  },
];

export default function Blog() {
  return (
    <div className="blog">
      <aside className="blog-sidebar">
        <h2>Categories</h2>
        <ul className="blog-categories">
          {categories.map((c) => (
            <li key={c}><a href="#">{c}</a></li>
          ))}
        </ul>

        <h2>Blog Comments</h2>

        <h2>Blog Tags</h2>
        <ul className="blog-tags">
          {tags.map((t) => (
            <li key={t}>
              <a href="#">
                <svg viewBox="0 0 16 16" width="11" height="11" aria-hidden="true">
                  <path fill="currentColor" d="M1 1h6l8 8-6 6-8-8zm3.5 2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z" fillRule="evenodd" />
                </svg>
                {t}
              </a>
            </li>
          ))}
        </ul>
      </aside>

      <main className="blog-posts">
        {posts.map((p) => (
          <article className="blog-post" key={p.title}>
            <img src={p.image} alt={p.title} />
            <div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <div className="blog-meta">
                <span>May 09, 2019</span>
                <a href="#">{p.comments} Comments</a>
              </div>
              <a href="#" className="blog-button">Read More</a>
            </div>
          </article>
        ))}
      </main>
    </div>
  );
}