import { addWishBook } from "../api/wishListBooks";
import React, { useState } from "react";
import { recommendBooks } from "../api/recommendationsApi";

export default function RecommendationsForm() {
  const [recAuthor, setRecAuthor] = useState("");
  const [recGenre, setRecGenre] = useState("");
  const [recommendations, setRecommendations] = useState([]);
  const [loadingRecs, setLoadingRecs] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalImage, setModalImage] = useState("");
  const [modalTitle, setModalTitle] = useState("");

  // Fetch recommendations
  async function handleRecommend(e) {
    e.preventDefault();
    setLoadingRecs(true);

    const recs = await recommendBooks({ author: recAuthor, genre: recGenre });
    setRecommendations(recs);

    setLoadingRecs(false);
  }

  // Add book to favorites
  async function handleFavorite(book, index) {
    try {
      await addWishBook({
        title: book.title,
        author: book.authors,
      });

      setRecommendations((prev) => prev.filter((_, i) => i !== index));
    } catch (err) {
      console.error("Failed to favorite book:", err);
    }
  }

  // Open modal
  function openModal(book) {
    if (!book.coverUrl) return;
    setModalImage(book.coverUrl);
    setModalTitle(book.title);
    setModalOpen(true);
  }

  // Close modal
  function closeModal() {
    setModalOpen(false);
    setModalImage("");
    setModalTitle("");
  }

  return (
    <div className="my-books-container">
      <h2>Book Recommendations</h2>

      {/* Recommendation Search Form */}
      <form className="add-book-form" onSubmit={handleRecommend}>
        <input
          type="text"
          placeholder="Author (optional)"
          value={recAuthor}
          onChange={(e) => setRecAuthor(e.target.value)}
        />
        <input
          type="text"
          placeholder="Genre (optional)"
          value={recGenre}
          onChange={(e) => setRecGenre(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {loadingRecs && <p>Loading recommendations...</p>}

      {/* Recommendations Table */}
      {recommendations.length > 0 && (
        <table className="books-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Author(s)</th>
              <th>Year Published</th>
              <th>Description</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {recommendations.map((book, index) => (
              <tr key={index}>
                <td
                  style={{ cursor: book.coverUrl ? "pointer" : "default", color: book.coverUrl ? "#2a6ebb" : "black" }}
                  onClick={() => openModal(book)}
                >
                  {book.title}
                </td>
                <td>{book.authors}</td>
                <td>{book.year}</td>
                <td>{book.description || "No description available."}</td>
                <td>
                  <button className="rec-button" onClick={() => handleFavorite(book, index)}>
                    ⭐ Favorite
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Modal */}
      {modalOpen && (
        <div
          className="modal-overlay"
          onClick={closeModal}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "8px",
              maxWidth: "400px",
              textAlign: "center",
              position: "relative",
            }}
          >
            <h3>{modalTitle}</h3>
            <img
              src={modalImage}
              alt={modalTitle}
              style={{ maxWidth: "100%", borderRadius: "6px", marginTop: "10px" }}
            />
            <button
              onClick={closeModal}
              style={{
                marginTop: "15px",
                backgroundColor: "#2a6ebb",
                color: "white",
                border: "none",
                padding: "8px 16px",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}