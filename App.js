import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Spot from "./components/Spot";
import SpotDetail from "./components/SpotDetail";
import spots from "./spots";
import 'bootstrap-icons/font/bootstrap-icons.css'; // Bootstrap Icons
import Sidebar from "./components/Sidebar";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSpot, setSelectedSpot] = useState(null);
  const [visibleCount, setVisibleCount] = useState(6); // initial cards visibles
  const [selectedCategory, setSelectedCategory] = useState(null);

  const filteredSpots = spots.filter((spot) => {
    const matchSearch = spot.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategory = selectedCategory ? spot.category === selectedCategory : true;
    return matchSearch && matchCategory;
  });

  const showMore = () => {
    setVisibleCount(visibleCount + 6);
  };

  // Si tklik sur une spot, afficher SpotDetail
  if (selectedSpot) {
    return <SpotDetail spot={selectedSpot} onBack={() => setSelectedSpot(null)} />;
  }

  return (
    <div style={{ display: "flex" }}>
      {/* Sidebar */}
      <Sidebar onSelectCategory={(cat) => setSelectedCategory(cat)} />

      {/* Contenu principal */}
      <div style={{ marginLeft: "250px", flex: 1 }}>
        <Navbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        {/* Section accueil avec background image */}
        <div
          id="home"
          style={{
            backgroundImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('https://i.pinimg.com/1200x/4a/38/a4/4a38a4cf3cb2f93e55edbd13169eb9a0.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            height: "250px",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            color: "white",
            textShadow: "1px 1px 3px rgba(0,0,0,0.7)",
            padding: "0 30px",
          }}
        >
          <div className="container">
            <h1
              className="text-left"
              style={{
                fontSize: "2.5rem",
                fontWeight: "650",
                color: "#fff",
                letterSpacing: "1px",
                textShadow: "1px 1px 2px rgba(0,0,0,0.3)",
                marginBottom: "20px",
              }}
            >
              Tourisme Agadir
            </h1>

            {/* Search bar sous le titre avec icon */}
            <div style={{ marginTop: "15px", maxWidth: "300px", position: "relative" }}>
              <input
                type="text"
                placeholder="Chercher un endroit..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="form-control"
                style={{ paddingLeft: "40px" }}
              />
              {searchTerm === "" && (
                <i
                  className="bi bi-search"
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "10px",
                    transform: "translateY(-50%)",
                    color: "#888",
                    fontSize: "1.1rem",
                    transition: "opacity 0.2s",
                  }}
                ></i>
              )}
            </div>
          </div>
        </div>

        {/* Section endroits */}
        <div id="spots" className="container mt-5">
          <div className="row">
            {filteredSpots.slice(0, visibleCount).map((spot) => (
              <div key={spot.id} className="col-md-4 mb-4">
                <Spot
                  {...spot}
                  onClick={() => setSelectedSpot(spot)}
                />
              </div>
            ))}
          </div>

          {visibleCount < filteredSpots.length && (
            <div className="text-center mb-5">
              <button className="btn btn-primary" onClick={showMore}>
                View More Experiences
              </button>
            </div>
          )}
        </div>

        {/* Footer Contact */}
        <footer id="contact" className="bg-dark text-white py-5 mt-5">
          <div className="container text-center">
            <h5>Contactez-nous</h5>
            <p>Email: info@tourismeagadir.ma</p>
            <p>Téléphone: +212 7 19 60 02 21</p>
            <p>© 2025 Tourisme Agadir. Tous droits réservés.</p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
