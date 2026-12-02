import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight, ArrowUpRight, Backpack, BriefcaseBusiness, Check,
  CheckCircle2, ChevronDown, ClipboardCheck, Compass, Facebook, FileText,
  Instagram, MapPin, Menu, Plane, Plus, Printer, RotateCcw, Sparkles, Sun,
  Trash2, Umbrella, X, Youtube,
} from 'lucide-react';
import mountainLakeFallback from './assets/images/mountain-lake-fallback.jpg';
import greenSuitcaseHero from './assets/images/green-suitcase-hero.jpg';
import foldedMap from './assets/images/folded-map.svg';
import flightTrail from './assets/images/flight-trail.svg';
import travelCase from './assets/images/travel-case.svg';
import directionSigns from './assets/images/direction-signs.svg';
import leafSpray from './assets/images/leaf-spray.svg';

const STORAGE_KEY = 'smart-packing-checklist-v1';
const CATEGORIES = ['Clothing', 'Toiletries', 'Electronics', 'Documents', 'Essentials'];
const TRIP_TYPES = ['Vacation', 'Business', 'Camping', 'Family Trip'];
const WEATHER_OPTIONS = ['Hot', 'Cold', 'Rainy'];

const makeItems = (trip) => {
  const days = Math.min(30, Math.max(1, Number(trip.days) || 1));
  const clothing = [
    { name: `Everyday outfits (${days})`, category: 'Clothing' },
    { name: 'Comfortable walking shoes', category: 'Clothing' },
    { name: 'Sleepwear', category: 'Clothing' },
    { name: 'Underwear & socks', category: 'Clothing' },
  ];
  if (trip.weather === 'Hot') clothing.push(
    { name: 'Lightweight, breathable layers', category: 'Clothing' },
    { name: 'Swimwear', category: 'Clothing' },
    { name: 'Sunglasses & sun hat', category: 'Clothing' },
  );
  if (trip.weather === 'Cold') clothing.push(
    { name: 'Warm coat', category: 'Clothing' },
    { name: 'Sweaters & thermal layers', category: 'Clothing' },
    { name: 'Gloves, scarf & beanie', category: 'Clothing' },
  );
  if (trip.weather === 'Rainy') clothing.push(
    { name: 'Waterproof jacket', category: 'Clothing' },
    { name: 'Umbrella', category: 'Essentials' },
    { name: 'Water-resistant shoes', category: 'Clothing' },
  );
  if (trip.type === 'Business') clothing.push(
    { name: 'Work outfits', category: 'Clothing' },
    { name: 'Smart shoes & accessories', category: 'Clothing' },
  );
  if (trip.type === 'Camping') clothing.push(
    { name: 'Hiking clothes', category: 'Clothing' },
    { name: 'Sturdy hiking boots', category: 'Clothing' },
    { name: 'Extra outdoor layers', category: 'Clothing' },
  );
  if (trip.type === 'Family Trip') clothing.push(
    { name: 'Extra outfit for everyone', category: 'Clothing' },
    { name: 'Comfortable family day-out clothes', category: 'Clothing' },
  );

  const essentials = [
    { name: 'Reusable water bottle', category: 'Essentials' },
    { name: 'Daily medications', category: 'Essentials' },
    { name: 'Travel-size hand sanitizer', category: 'Essentials' },
    { name: 'Day bag', category: 'Essentials' },
  ];
  if (trip.type === 'Camping') essentials.push(
    { name: 'Tent & sleeping bag', category: 'Essentials' },
    { name: 'Flashlight or headlamp', category: 'Essentials' },
    { name: 'Insect repellent', category: 'Essentials' },
  );

  return [
    ...clothing,
    { name: 'Toothbrush & toothpaste', category: 'Toiletries' },
    { name: 'Shampoo & conditioner', category: 'Toiletries' },
    { name: 'Skincare & personal care', category: 'Toiletries' },
    { name: 'Sunscreen', category: 'Toiletries' },
    { name: 'Phone & charger', category: 'Electronics' },
    { name: 'Headphones', category: 'Electronics' },
    { name: 'Power bank', category: 'Electronics' },
    { name: 'Camera & charger', category: 'Electronics' },
    { name: 'ID / passport', category: 'Documents' },
    { name: 'Tickets & reservations', category: 'Documents' },
    { name: 'Travel insurance details', category: 'Documents' },
    ...essentials,
  ].map((item, index) => ({ ...item, id: `${Date.now()}-${index}`, checked: false }));
};

function Brand({ footer = false }) {
  return (
    <a className={`brand${footer ? ' brand-footer' : ''}`} href="#home" aria-label="Smart Packing home">
      <span className="brand-mark"><BriefcaseBusiness size={24} strokeWidth={1.8} /></span>
      <span className="brand-copy"><span className="brand-name">Smart<span className="brand-weight"> Packing</span></span><small>Your Travel Packing Assistant</small></span>
    </a>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [['Home', '#home'], ['How it works', '#how-it-works'], ['Features', '#features'], ['About', '#footer']];
  return (
    <header className="site-header">
      <nav className="nav-wrap container" aria-label="Main navigation">
        <Brand />
        <button className="menu-toggle icon-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <div className={`nav-links${menuOpen ? ' nav-open' : ''}`}>
          {links.map(([label, href]) => <a className={label === 'Home' ? 'nav-active' : ''} href={href} key={label} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="nav-cta" href="#planner" onClick={() => setMenuOpen(false)}><Plane size={15} /> Get started <ArrowUpRight size={15} /></a>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero container" id="home">
      <div className="hero-copy">
        <h1><span>Pack Smart.</span><em>Travel Stress-Free.</em></h1>
        <p>Plan your trip, get a personalized packing checklist, and never forget an essential again.</p>
        <div className="hero-actions">
          <a className="button button-dark" href="#planner"><Plane size={18} fill="currentColor" /> Start Packing <ArrowRight size={17} /></a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-landscape"><img src={greenSuitcaseHero} alt="A traveler with an olive green suitcase and straw hat beside a mountain lake" onError={(event) => { event.currentTarget.src = mountainLakeFallback; }} /></div>
        <img className="route-doodle" src={flightTrail} alt="" aria-hidden="true" />
        <img className="hero-leaves hero-leaves-top" src={leafSpray} alt="" aria-hidden="true" />
        <img className="hero-leaves hero-leaves-bottom" src={leafSpray} alt="" aria-hidden="true" />
      </div>
    </section>
  );
}

function Planner({ trip, setTrip, onGenerate }) {
  const update = (key, value) => setTrip((current) => ({ ...current, [key]: value }));
  return (
    <section className="planner-section" id="planner">
      <div className="container">
        <form className="planner-card" onSubmit={(event) => { event.preventDefault(); onGenerate(); }}>
          <div className="planner-intro"><img className="planner-map-icon" src={foldedMap} alt="" /><div><h2>Plan Your Trip</h2><p>Tell us about your trip, and we’ll generate a smart packing list for you.</p></div></div>
          <label className="field destination-field">
            <span className="field-label"><MapPin size={17} /> Destination</span>
            <span className="input-shell"><input value={trip.destination} onChange={(event) => update('destination', event.target.value)} placeholder="e.g. Kyoto, Japan" aria-label="Destination" /></span>
          </label>
          <label className="field days-field">
            <span className="field-label"><FileText size={17} /> Number of Days</span>
            <span className="input-shell"><input type="number" min="1" max="30" value={trip.days} onChange={(event) => update('days', event.target.value)} aria-label="Number of days" /><span className="input-suffix">days</span></span>
          </label>
          <label className="field">
            <span className="field-label"><BriefcaseBusiness size={17} /> Trip Type</span>
            <span className="select-shell"><select value={trip.type} onChange={(event) => update('type', event.target.value)} aria-label="Trip type"><option value="" disabled>Select trip type</option>{TRIP_TYPES.map((type) => <option key={type}>{type}</option>)}</select><ChevronDown size={16} /></span>
          </label>
          <label className="field weather-field">
            <span className="field-label"><Sun size={17} /> Weather</span>
            <span className="select-shell"><select value={trip.weather} onChange={(event) => update('weather', event.target.value)} aria-label="Weather"><option value="" disabled>Select weather</option>{WEATHER_OPTIONS.map((weather) => <option key={weather}>{weather}</option>)}</select><ChevronDown size={16} /></span>
          </label>
          <button className="button button-olive generate-button" type="submit"><Sparkles size={17} /> <span>Generate<br className="generate-break" /> Packing List</span></button>
        </form>
      </div>
    </section>
  );
}

function Checklist({ trip, items, setItems, generated, onReset, notice }) {
  const [newItem, setNewItem] = useState('');
  const [newCategory, setNewCategory] = useState('Essentials');
  const completed = items.filter((item) => item.checked).length;
  const progress = items.length ? Math.round((completed / items.length) * 100) : 0;
  const groups = useMemo(() => CATEGORIES.map((category) => ({
    category,
    items: items.filter((item) => item.category === category),
  })), [items]);

  const addItem = (event) => {
    event.preventDefault();
    const name = newItem.trim();
    if (!name) return;
    setItems((current) => [...current, { id: `${Date.now()}-${Math.random()}`, name, category: newCategory, checked: false }]);
    setNewItem('');
  };
  const toggleItem = (id) => setItems((current) => current.map((item) => item.id === id ? { ...item, checked: !item.checked } : item));
  const deleteItem = (id) => setItems((current) => current.filter((item) => item.id !== id));

  return (
    <section className="checklist-section container" id="checklist">
      <div className="checklist-top">
        <div><span className="eyebrow">YOUR TRIP, THOUGHTFULLY PACKED</span><h2>Your packing <em>list.</em></h2><p className="checklist-subtitle">{generated ? <>A little list for <strong>{trip.destination || 'your next adventure'}</strong> · {trip.days} {Number(trip.days) === 1 ? 'day' : 'days'}</> : 'Your personal checklist will appear here when you’re ready to plan.'}</p></div>
        <div className="list-actions">
          <button className="button button-outline" onClick={() => window.print()} disabled={!items.length}><Printer size={16} /> Print list</button>
          <button className="button button-quiet" onClick={onReset} disabled={!items.length}><RotateCcw size={15} /> Reset</button>
        </div>
      </div>
      {notice && <p className="sr-only" role="status">{notice}</p>}
      {items.length > 0 ? (
        <div className="checklist-layout">
          <div className="packing-card">
            <div className="progress-header"><span><CheckCircle2 size={17} /> Your progress</span><strong>{completed} <small>/ {items.length} packed</small></strong></div>
            <div className="progress-track" role="progressbar" aria-label="Packing progress" aria-valuenow={progress} aria-valuemin="0" aria-valuemax="100"><span style={{ width: `${progress}%` }} /></div>
            <div className="progress-foot"><span>{progress === 100 ? 'All packed. You’re ready to go!' : 'You’ve got this.'}</span><b>{progress}%</b></div>
            <div className="category-grid">
              {groups.map(({ category, items: categoryItems }) => categoryItems.length > 0 && (
                <section className={`category-block category-${category.toLowerCase()}`} key={category}>
                  <div className="category-title"><span className="category-icon">{category === 'Clothing' ? <Backpack size={18} /> : category === 'Toiletries' ? <Sparkles size={18} /> : category === 'Electronics' ? <Compass size={18} /> : category === 'Documents' ? <FileText size={18} /> : <CheckCircle2 size={18} />}</span><h3>{category}</h3><span className="category-count">{categoryItems.length}</span></div>
                  <ul className="packing-items">
                    {categoryItems.map((item) => <li className={item.checked ? 'item-checked' : ''} key={item.id}>
                      <button className="check-control" onClick={() => toggleItem(item.id)} aria-label={`${item.checked ? 'Uncheck' : 'Check'} ${item.name}`} aria-pressed={item.checked}>{item.checked && <Check size={13} />}</button>
                      <span className="item-name">{item.name}</span>
                      <button className="delete-item" onClick={() => deleteItem(item.id)} aria-label={`Delete ${item.name}`}><Trash2 size={15} /></button>
                    </li>)}
                  </ul>
                </section>
              ))}
            </div>
            <form className="add-item-form" onSubmit={addItem}>
              <Plus size={18} />
              <input value={newItem} onChange={(event) => setNewItem(event.target.value)} placeholder="Add something to your list..." aria-label="New packing item" />
              <select value={newCategory} onChange={(event) => setNewCategory(event.target.value)} aria-label="Category for new item">{CATEGORIES.map((category) => <option key={category}>{category}</option>)}</select>
              <button type="submit" className="add-item-button" aria-label="Add item"><ArrowRight size={17} /></button>
            </form>
          </div>
          <aside className="list-aside">
            <div className="aside-image-wrap"><img src={mountainLakeFallback} alt="A peaceful mountain lake at a travel destination" /></div>
            <div className="aside-note"><span className="aside-icon"><Sparkles size={17} /></span><h3>Leave room<br />for the good stuff.</h3><p>The best souvenirs are the stories you bring back. Pack light, wander far.</p><span className="aside-signoff">HAPPY TRAILS <ArrowRight size={13} /></span></div>
          </aside>
        </div>
      ) : (
        <div className="empty-checklist"><div className="empty-icon"><Backpack size={28} /></div><h3>Your next trip starts here</h3><p>Fill in your trip details above and we’ll make you a packing list that feels like it was made just for you.</p><a href="#planner" className="text-link">Plan a trip <ArrowRight size={15} /></a></div>
      )}
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { number: '1', icon: <MapPin size={25} />, title: 'Enter Trip Details', text: 'Add your destination, number of days, trip type and weather.' },
    { number: '2', icon: <ClipboardCheck size={25} />, title: 'Generate Packing List', text: 'Get a smart, personalized packing checklist instantly.' },
    { number: '3', icon: <BriefcaseBusiness size={25} />, title: 'Pack & Track', text: 'Tick the items as you pack and track your progress.' },
  ];
  return (
    <section className="how-section" id="how-it-works">
      <div className="container">
        <div className="section-heading centered-heading"><h2><span className="heading-flourish">✿</span> How It Works <span className="heading-flourish">✿</span></h2></div>
        <div className="how-strip">
          <img className="how-side-illustration how-suitcase" src={travelCase} alt="Illustrated travel suitcase decorated with travel stickers" />
          <div className="steps-grid">{steps.map((step, index) => <React.Fragment key={step.number}>
            <article className="step-card">
              <span className={`step-icon step-icon-${step.number}`}>{step.icon}<b>{step.number}</b></span>
              <div><h3>{step.title}</h3><p>{step.text}</p></div>
            </article>
            {index < steps.length - 1 && <ArrowRight className="step-arrow" size={23} aria-hidden="true" />}
          </React.Fragment>)}</div>
          <img className="how-side-illustration how-signs" src={directionSigns} alt="Wooden direction signs pointing toward vacation, business and camping trips" />
        </div>
      </div>
    </section>
  );
}

function Features() {
  const features = [
    { icon: <ClipboardCheck />, title: 'Personalized Packing Lists', text: 'Get packing suggestions based on your trip details.' },
    { icon: <Umbrella />, title: 'Weather-Based Suggestions', text: 'Pack the right items for the expected weather.' },
    { icon: <CheckCircle2 />, title: 'Smart Checklist', text: 'Add, edit and tick off items easily.' },
    { icon: <ArrowUpRight />, title: 'Progress Tracking', text: 'See how much you’ve packed at a glance.' },
    { icon: <Backpack />, title: 'Save Your Packing List', text: 'Keep your list for later and reuse it anytime.' },
  ];
  return (
    <section className="features-section" id="features">
      <div className="container">
        <div className="features-heading"><span className="heading-flourish">✿</span><h2>Features</h2><span className="heading-flourish">✿</span></div>
        <div className="feature-list">{features.map((feature, index) => <article className={`feature-row feature-card feature-card-${index + 1}`} key={feature.title}><span className="feature-icon">{feature.icon}</span><span className="feature-index">0{index + 1}</span><h3>{feature.title}</h3><p>{feature.text}</p><span className="feature-arrow"><ArrowUpRight size={17} /></span></article>)}</div>
      </div>
    </section>
  );
}

function Footer() {
  return <footer className="site-footer" id="footer"><div className="container"><div className="footer-main">
    <div className="footer-brand"><Brand footer /></div>
    <nav className="footer-links" aria-label="Footer navigation"><a href="#home">Home</a><a href="#how-it-works">How It Works</a><a href="#features">Features</a><a href="#footer">About</a></nav>
    <div className="footer-social" aria-label="Social media">
      <a href="https://www.instagram.com/" aria-label="Instagram"><Instagram size={18} /></a>
      <a href="https://www.youtube.com/" aria-label="YouTube"><Youtube size={19} /></a>
      <a href="https://www.facebook.com/" aria-label="Facebook"><Facebook size={18} /></a>
    </div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} Smart Packing. All rights reserved.</span><span>Your Travel Packing Assistant</span></div></div></footer>;
}

function App() {
  const [trip, setTrip] = useState({ destination: '', days: '3', type: '', weather: '' });
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : null;
      return Array.isArray(parsed?.items) ? parsed.items : [];
    } catch (error) {
      console.error('Unable to load the saved packing list.', error);
      return [];
    }
  });
  const [generated, setGenerated] = useState(() => {
    try { return Boolean(JSON.parse(localStorage.getItem(STORAGE_KEY))?.generated); }
    catch { return false; }
  });
  const [notice, setNotice] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, generated }));
    } catch (error) {
      console.error('Unable to save the packing list.', error);
      setNotice('Your changes could not be saved in this browser.');
    }
  }, [items, generated]);

  const generate = () => {
    const days = Number(trip.days);
    if (!Number.isInteger(days) || days < 1 || days > 30) {
      setNotice('Choose a trip length between 1 and 30 days.');
      return;
    }
    setItems(makeItems(trip));
    setGenerated(true);
    setNotice('Your packing list is ready.');
    document.getElementById('checklist')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const reset = () => {
    setItems([]);
    setGenerated(false);
    setNotice('Packing list reset.');
  };

  return <><Navbar /><main><Hero /><Planner trip={trip} setTrip={setTrip} onGenerate={generate} />{items.length > 0 && <Checklist trip={trip} items={items} setItems={setItems} generated={generated} onReset={reset} notice={notice} />}<Features /><HowItWorks /></main><Footer /></>;
}

export default App;
