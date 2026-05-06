import React, { useState } from "react";
import DestinationCard from "./DestinationCard";

interface Destination {
  id: number;
  name: string;
  location: string;
  rating: number;
  imageUrl: string;
}

const TravelDestination = () => {
  const [favorites, setFavorites] = useState<Destination[]>([]);

  const destinations: Destination[] = [
    {
      id: 1,
      name: "Nusa Penida Beach",
      location: "Bali",
      rating: 4.8,
      imageUrl:
        "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=400&h=300&fit=crop&crop=center",
    },
    {
      id: 2,
      name: "Mount Fuji",
      location: "Japan",
      rating: 4.7,
      imageUrl:
        "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=400&h=300&fit=crop&crop=center",
    },
    {
      id: 3,
      name: "Eiffel Tower",
      location: "Paris",
      rating: 4.6,
      imageUrl:
        "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=400&h=300&fit=crop&crop=center",
    },
    {
      id: 4,
      name: "Machu Picchu",
      location: "Peru",
      rating: 4.9,
      imageUrl:
        "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=400&h=300&fit=crop&crop=center",
    },
    {
      id: 5,
      name: "Raja Ampat",
      location: "Papua",
      rating: 4.8,
      imageUrl:
        "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop&crop=center",
    },
    {
      id: 6,
      name: "Tokyo Skytree",
      location: "Japan",
      rating: 4.5,
      imageUrl:
        "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=300&fit=crop&crop=center",
    },
  ];

  const addToFavorites = (destination: Destination) => {
    if (!favorites.find((fav) => fav.id === destination.id)) {
      setFavorites([...favorites, destination]);
    }
  };

  const removeFromFavorites = (id: number) => {
    setFavorites(favorites.filter((fav) => fav.id !== id));
  };

  // ✅ background benar pakai url('...')
  const backgroundStyle: React.CSSProperties = {
    backgroundImage: `url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&h=1080&fit=crop&crop=center')`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    backgroundAttachment: "fixed",
    minHeight: "100vh",
    position: "relative",
  };

  const overlayStyle: React.CSSProperties = {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(249, 250, 251, 0.85)",
    backdropFilter: "blur(2px)",
  };

  const containerStyle: React.CSSProperties = {
    padding: "24px",
    minHeight: "100vh",
    maxWidth: "1200px",
    margin: "0 auto",
    position: "relative",
    zIndex: 1,
  };

  const titleStyle: React.CSSProperties = {
    fontSize: "42px",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: "16px",
    background: "linear-gradient(to right, #3b82f6, #8b5cf6)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    letterSpacing: "1px",
    textShadow: "0 2px 4px rgba(0,0,0,0.1)",
  };

  const subtitleStyle: React.CSSProperties = {
    fontSize: "18px",
    textAlign: "center",
    color: "#374151",
    marginBottom: "40px",
    fontWeight: "500",
    textShadow: "0 1px 2px rgba(0,0,0,0.1)",
  };

  const sectionStyle: React.CSSProperties = {
    marginBottom: "40px",
  };

  const sectionTitleStyle: React.CSSProperties = {
    fontSize: "28px",
    fontWeight: "600",
    marginBottom: "20px",
    color: "#1f2937",
    textAlign: "center",
    textShadow: "0 1px 2px rgba(0,0,0,0.1)",
  };

  const scrollContainerStyle: React.CSSProperties = {
    display: "flex",
    gap: "20px",
    overflowX: "auto",
    paddingBottom: "20px",
    padding: "0 10px",
  };

  const buttonStyle: React.CSSProperties = {
    padding: "10px 20px",
    borderRadius: "8px",
    fontWeight: "500",
    transition: "all 0.2s",
    border: "none",
    cursor: "pointer",
    fontSize: "14px",
  };

  const addButtonStyle: React.CSSProperties = {
    ...buttonStyle,
    backgroundColor: "#3b82f6",
    color: "white",
    boxShadow: "0 2px 4px rgba(59, 130, 246, 0.3)",
  };

  const addButtonDisabledStyle: React.CSSProperties = {
    ...buttonStyle,
    backgroundColor: "#d1d5db",
    color: "#6b7280",
    cursor: "not-allowed",
  };

  const removeButtonStyle: React.CSSProperties = {
    ...buttonStyle,
    backgroundColor: "#ef4444",
    color: "white",
    boxShadow: "0 2px 4px rgba(239, 68, 68, 0.3)",
  };

  const emptyStateStyle: React.CSSProperties = {
    color: "#6b7280",
    textAlign: "center",
    padding: "40px 0",
    fontSize: "16px",
    textShadow: "0 1px 2px rgba(0,0,0,0.1)",
  };

  return (
    <div style={backgroundStyle}>
      <div style={overlayStyle}></div>
      <div style={containerStyle}>
        {/* Header Section */}
        <div style={{ textAlign: "center", marginBottom: "50px" }}>
          <h1 style={titleStyle}>Travel Destination Explorer</h1>
          <p style={subtitleStyle}>Discover amazing places around the world</p>
        </div>

        {/* Daftar Destinasi */}
        <div style={sectionStyle}>
          <h2 style={sectionTitleStyle}>Popular Destinations</h2>
          <div style={scrollContainerStyle}>
            {destinations.map((destination) => (
              <DestinationCard
                key={destination.id}
                name={destination.name}
                location={destination.location}
                rating={destination.rating}
                imageUrl={destination.imageUrl}
              >
                <button
                  onClick={() => addToFavorites(destination)}
                  disabled={favorites.some((fav) => fav.id === destination.id)}
                  style={
                    favorites.some((fav) => fav.id === destination.id)
                      ? addButtonDisabledStyle
                      : addButtonStyle
                  }
                >
                  {favorites.some((fav) => fav.id === destination.id)
                    ? "✓ Added"
                    : "Tambahkan ke Favorit"}
                </button>
              </DestinationCard>
            ))}
          </div>
        </div>

        {/* Favorit */}
        <div>
          <h2 style={sectionTitleStyle}>My Favorites ({favorites.length})</h2>
          {favorites.length === 0 ? (
            <p style={emptyStateStyle}>Belum ada destinasi favorit.</p>
          ) : (
            <div style={scrollContainerStyle}>
              {favorites.map((favorite) => (
                <DestinationCard
                  key={favorite.id}
                  name={favorite.name}
                  location={favorite.location}
                  rating={favorite.rating}
                  imageUrl={favorite.imageUrl}
                >
                  <button
                    onClick={() => removeFromFavorites(favorite.id)}
                    style={removeButtonStyle}
                  >
                    Hapus dari Favorit
                  </button>
                </DestinationCard>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TravelDestination;
