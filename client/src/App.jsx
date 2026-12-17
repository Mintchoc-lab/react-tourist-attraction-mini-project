import { useState, useEffect } from "react";
import axios from "axios";
import SearchBar from "./components/SearchBar";
import TripCard from "./components/TripCard";
import "./App.css";

function App() {
  const [searchText, setSearchText] = useState("");
  const [trips, setTrips] = useState([]);

  const getTrips = async (keywords) => {
    try {
      const response = await axios.get(
        `http://localhost:4001/trips?keywords=${keywords}`
      );
      setTrips(response.data.data);
    } catch (error) {
      console.error("Error fetching trips:", error);
    }
  };

  useEffect(() => {
    getTrips(searchText);
  }, [searchText]);

  const handleSelectTag = (clickedTag) => {
    const currentKeywords = searchText
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    if (currentKeywords.includes(clickedTag)) {
      return;
    }

    const updatedText = [...currentKeywords, clickedTag].join(" ");
    setSearchText(updatedText);
  };

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
      <h1 style={{ color: "#2c93d5", textAlign: "center", fontSize: "40px" }}>
        เที่ยวไหนดี
      </h1>

      <SearchBar searchText={searchText} onSearchChange={setSearchText} />

      <div>
        {trips.map((trip) => (
          <TripCard
            key={trip.eid}
            trip={trip}
            onSelectTag={handleSelectTag}
          />
        ))}
      </div>
    </div>
  );
}

export default App;