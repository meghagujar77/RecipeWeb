import { Link } from 'react-router-dom';
import registerImg from '../assets/recipe-pasta.jpg';
import { IconArrowRight, IconPlus } from '../components/Icons';
import './About.css';

export default function About() {
  return (
    <div>
      <section className="page-header-band">
        <div className="container">
          <span className="section-eyebrow">Our Story</span>
          <h1>Built for Everyday Home Cooks</h1>
          <p>FlavorCraft connects your Express &amp; MongoDB recipe backend with a warm, fast, mobile-first culinary experience.</p>
        </div>
      </section>

      <section className="page-section">
        <div className="container fade-up">
          <div className="about-story">
            <div>
              <h2>Every great meal starts with a shared recipe.</h2>
              <p>
                Whether you&apos;re simmering Sunday butter chicken, whisking fluffy blueberry pancakes, or whipping up a 20-minute garlic mushroom pasta, FlavorCraft makes it effortless to save, organize, and revisit every ingredient and step.
              </p>
              <p>
                Designed specifically around your backend REST endpoints (<code>GET /recipes</code>, <code>GET /recipes/:id</code>, <code>POST /recipes</code>, <code>PUT /recipes/:id</code>, and <code>DELETE /recipes/:id</code>), every page adapts cleanly from widescreen desktops to phones in the kitchen.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 22 }}>
                <Link to="/recipes" className="btn btn-primary">
                  Browse Recipes
                  <IconArrowRight size={16} />
                </Link>
                <Link to="/add-recipe" className="btn btn-outline">
                  <IconPlus size={16} />
                  Share a Dish
                </Link>
              </div>
            </div>
            <img src={registerImg} alt="Fresh cooking ingredients flat lay" className="about-story-img" />
          </div>

          <div className="about-features">
            <div className="about-feature-card">
              <div className="about-feature-num">01</div>
              <h3>Full Recipe CRUD</h3>
              <p>Create, view, search, edit, and delete recipes with dynamic ingredient lists and live preview cards.</p>
            </div>
            <div className="about-feature-card">
              <div className="about-feature-num">02</div>
              <h3>Kitchen-Ready UX</h3>
              <p>Check off ingredients as you cook, follow clean numbered instruction steps, and bookmark favorites for later.</p>
            </div>
            <div className="about-feature-card">
              <div className="about-feature-num">03</div>
              <h3>Responsive Everywhere</h3>
              <p>Fluid layouts, crisp food photography, and a mobile navigation drawer make cooking from your phone effortless.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
