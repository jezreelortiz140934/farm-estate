import React from 'react';

function App() {
  const featuredProperties = [
    { id: 1, location: "County of Two Hills", province: "AB", price: "$1,580,000", image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=500" },
    { id: 2, location: "Newell County", province: "AB", acres: "621.78 ACRE", image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=500" },
    { id: 3, location: "Wheatland", province: "AB", price: "$3,050,000", acres: "470.32 ACRE", image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=500" },
    { id: 4, location: "Special Area 3", province: "AB", price: "$1,000,000", acres: "144 ACRE", image: "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=500" },
    { id: 5, location: "RM of Mervin No. 499", province: "SK", price: "$250,000", image: "https://images.unsplash.com/photo-1589923188900-85dae523342b?w=500" },
    { id: 6, location: "Lethbridge", province: "AB", price: "$600,000", image: "https://images.unsplash.com/photo-1561132669-1d2ea0628dc4?w=500" },
  ];

  const offices = [
    { name: "COALDALE", address: "1817 20 Ave, Coaldale, AB T1M 1M7", phone: "1-866-345-3414" },
    { name: "LETHBRIDGE", address: "1516 - 3 Avenue, Lethbridge, AB T1J 0K8", phone: "403-394-0084" },
    { name: "BROOKS", address: "228 2 St W, Brooks, AB T1R 0S3", phone: "866-345-3414" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-800 to-green-600 text-white py-32 px-4">
        <div className="container mx-auto max-w-7xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Land, Farms and Ranches for Sale</h1>
          <p className="text-xl mb-8 max-w-2xl">Your trusted partner in agricultural real estate across Western Canada</p>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-7xl">
          <h2 className="text-4xl font-bold text-gray-900 mb-12">Featured Properties</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property) => (
              <div key={property.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
                <div className="h-64 bg-gray-300 overflow-hidden">
                  <img src={property.image} alt={property.location} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-6">
                  <p className="text-sm text-green-600 font-semibold mb-2">FARM/LAND</p>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{property.location}</h3>
                  <p className="text-gray-600 mb-3">{property.province}</p>
                  {property.price && <p className="text-2xl font-bold text-green-700">{property.price}</p>}
                  {property.acres && <p className="text-lg text-gray-700">{property.acres}</p>}
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button className="bg-green-600 text-white px-8 py-3 rounded-md font-semibold hover:bg-green-700 transition">
              VIEW ALL
            </button>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Who We Are</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Welcome to Farm Real Estate, powered by Real Estate Centre - your trusted partner in agricultural real estate. 
                Locally owned and deeply rooted in the farming communities of Alberta and Saskatchewan, our brokerage is built 
                on a foundation of professionalism, integrity, and deep agricultural expertise.
              </p>
              <p className="text-gray-700 mb-6 leading-relaxed">
                We specialize in a wide range of agricultural properties, including farms, ranches, dairy operations, poultry farms, 
                and hog operations. Guided by our philosophy, "Working Local in a Global Marketplace™," we combine in-depth local 
                expertise with a global reach — ensuring you achieve the best possible results, whether you're buying or selling.
              </p>
              <div className="flex gap-4">
                <button className="bg-green-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-green-700 transition">
                  OUR AGENTS
                </button>
                <button className="border-2 border-green-600 text-green-600 px-6 py-3 rounded-md font-semibold hover:bg-green-50 transition">
                  CONTACT US
                </button>
              </div>
            </div>
            <div className="h-96 bg-gray-300 rounded-lg overflow-hidden">
              <img src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800" alt="Who we are" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Farms for Sale */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="h-96 bg-gray-300 rounded-lg overflow-hidden order-2 lg:order-1">
              <img src="https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800" alt="Farms for sale" className="w-full h-full object-cover" />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Farms for Sale</h2>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">Discover Your Next Agricultural Opportunity</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                At Farm Real Estate, powered by Real Estate Centre, we connect you with a wide range of farms for sale across 
                Western Canada. Our listings are updated daily, offering a diverse selection to match your specific farming goals.
              </p>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Buying or selling farm and rural property is more complex than typical real estate transactions. From water, mineral, 
                and surface rights to zoning laws and tax regulations, there are critical factors to consider. Our expert team 
                understands the intricacies of agricultural real estate.
              </p>
              <div className="flex gap-4">
                <button className="bg-green-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-green-700 transition">
                  VIEW ALL FARMS
                </button>
                <button className="border-2 border-green-600 text-green-600 px-6 py-3 rounded-md font-semibold hover:bg-green-50 transition">
                  CONTACT US
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Auctions */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Auctions</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Whether you're looking to acquire prime farmland, sell your property, or simply explore the market, our auction 
                platform offers a seamless and trustworthy experience. At Farmauction.com, powered by Real Estate Centre, we connect 
                buyers and sellers nationwide with a diverse range of agricultural properties.
              </p>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Discover the advantages of our professional, transparent, and efficient auction services. Join our growing community 
                today and take the next step toward achieving your agricultural real estate goals.
              </p>
              <button className="bg-green-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-green-700 transition">
                LEARN MORE
              </button>
            </div>
            <div className="h-96 bg-gray-300 rounded-lg overflow-hidden">
              <img src="https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800" alt="Auctions" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Office Locations */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Get in Touch!</h3>
              <form className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Full Name" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <input 
                  type="email" 
                  placeholder="Email" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <input 
                  type="tel" 
                  placeholder="Phone" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <textarea 
                  placeholder="Questions or Comments?" 
                  rows="4" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                ></textarea>
                <div className="flex items-start gap-2">
                  <input type="checkbox" id="opt-in" className="mt-1" />
                  <label htmlFor="opt-in" className="text-sm text-gray-600">
                    I agree to receive marketing and customer service calls and text messages. 
                    To opt out, reply 'stop' at any time.
                  </label>
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-green-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-green-700 transition"
                >
                  SEND
                </button>
              </form>
            </div>

            {/* Office Locations */}
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Office Locations</h3>
              <div className="space-y-6">
                {offices.map((office, index) => (
                  <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                    <h4 className="text-xl font-bold text-gray-900 mb-2">REAL ESTATE CENTRE {office.name}</h4>
                    <p className="text-gray-600 mb-2">{office.address}</p>
                    <p className="text-gray-900 font-semibold">Phone: {office.phone}</p>
                    <button className="mt-3 text-green-600 font-semibold hover:text-green-700">
                      Our Agents →
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto max-w-7xl text-center">
          <p className="text-lg mb-4">Farm Real Estate powered by Real Estate Centre</p>
          <p className="text-gray-400 mb-6">Phone: 1-866-345-3414 | Email: info@farmrealestate.com</p>
          <div className="flex justify-center gap-6">
            <a href="#" className="hover:text-green-400 transition">Facebook</a>
            <a href="#" className="hover:text-green-400 transition">Instagram</a>
            <a href="#" className="hover:text-green-400 transition">Twitter</a>
            <a href="#" className="hover:text-green-400 transition">YouTube</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
