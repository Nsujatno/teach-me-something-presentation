import React from 'react';

// --- TypeScript Interfaces ---
interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: 'Hot Coffee' | 'Iced Coffee' | 'Pastries';
}

// --- Mock Data ---
const menuItems: MenuItem[] = [
  { id: 1, name: 'Espresso', description: 'Rich, bold, and smooth single shot.', price: 2.50, category: 'Hot Coffee' },
  { id: 2, name: 'Cappuccino', description: 'Espresso with steamed milk and a deep layer of foam.', price: 4.25, category: 'Hot Coffee' },
  { id: 3, name: 'Vanilla Iced Latte', description: 'Espresso and cold milk over ice with house-made vanilla syrup.', price: 4.75, category: 'Iced Coffee' },
  { id: 4, name: 'Cold Brew', description: 'Steeped for 18 hours for a smooth, less acidic flavor.', price: 4.00, category: 'Iced Coffee' },
  { id: 5, name: 'Butter Croissant', description: 'Flaky, buttery, and baked fresh daily.', price: 3.50, category: 'Pastries' },
  { id: 6, name: 'Blueberry Muffin', description: 'Topped with an oat streusel crunch.', price: 3.00, category: 'Pastries' },
];

// --- Components ---

const Header: React.FC = () => (
  <header className="bg-stone-900 text-stone-50 p-6 shadow-md sticky top-0 z-50">
    <div className="max-w-5xl mx-auto flex justify-between items-center">
      <h1 className="text-2xl font-bold tracking-wider">THE COFFEE SHOP</h1>
      <nav className="space-x-6 hidden md:block text-sm font-medium">
        <a href="#home" className="hover:text-amber-400 transition">Home</a>
        <a href="#menu" className="hover:text-amber-400 transition">Menu</a>
        <a href="#visit" className="hover:text-amber-400 transition">Visit Us</a>
      </nav>
    </div>
  </header>
);

const Hero: React.FC = () => (
  <section id="home" className="bg-stone-100 py-24 px-6 text-center flex flex-col items-center">
    <h2 className="text-5xl font-extrabold text-stone-800 mb-4">Crafted with Passion.</h2>
    <p className="text-xl text-stone-600 mb-8 max-w-2xl">
      Locally roasted beans, expert baristas, and a cozy atmosphere. Start your morning right or find your afternoon escape.
    </p>
    <a href="#menu" className="bg-amber-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-amber-700 transition shadow-lg">
      View Our Menu
    </a>
  </section>
);

const Menu: React.FC = () => {
  // Group items by category for display
  const categories = Array.from(new Set(menuItems.map(item => item.category)));

  return (
    <section id="menu" className="py-20 px-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold text-center text-stone-800 mb-12">Our Menu</h2>
      
      <div className="grid md:grid-cols-2 gap-12">
        {categories.map(category => (
          <div key={category}>
            <h3 className="text-2xl font-semibold text-amber-700 border-b-2 border-stone-200 pb-2 mb-6">
              {category}
            </h3>
            <ul className="space-y-6">
              {menuItems.filter(item => item.category === category).map(item => (
                <li key={item.id} className="flex justify-between items-start">
                  <div>
                    <h4 className="text-lg font-bold text-stone-800">{item.name}</h4>
                    <p className="text-sm text-stone-600 mt-1 pr-4">{item.description}</p>
                  </div>
                  <span className="text-lg font-semibold text-stone-900">
                    ${item.price.toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

const Footer: React.FC = () => (
  <footer id="visit" className="bg-stone-900 text-stone-400 py-12 px-6 text-center">
    <div className="max-w-3xl mx-auto">
      <h2 className="text-xl font-bold text-stone-50 mb-4">Visit The Coffee Shop</h2>
      <p className="mb-2">123 Espresso Lane, Caffeination City, WA 98000</p>
      <p className="mb-6">Open Mon-Fri: 6am - 6pm | Sat-Sun: 7am - 4pm</p>
      <p className="text-sm border-t border-stone-700 pt-6">
        &copy; {new Date().getFullYear()} The Coffee Shop. All rights reserved.
      </p>
    </div>
  </footer>
);

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-stone-50 font-sans selection:bg-amber-200">
      <Header />
      <main>
        <Hero />
        <Menu />
      </main>
      <Footer />
    </div>
  );
};

export default App;