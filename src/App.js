import React, { useEffect, useState } from "react";
import "./App.css";

const API_KEY = "594c4239ea698d51ed8cd75aa0320dc6";
const N = 3;

function App() {
  const [articles, setArticles] = useState([]);
  const [allArticles, setAllArticles] = useState([]);
  const [search, setSearch] = useState("");

    useEffect(() => {
    fetch(`https://gnews.io/api/v4/top-headlines?lang=en&max=${N}&apikey=${API_KEY}`)
      .then(res => res.json())
      .then(data => {
        if (data.articles) {
          setArticles(data.articles);
          setAllArticles(data.articles);
        } else {
          console.error("API error:", data);
        }
      })
      .catch(err => console.error("Fetch error:", err));
  }, []);

  const handleSearch = () => {

    if (!search.trim()) {
    setArticles(allArticles);
    return;
  }

  const localResults = allArticles.filter(a =>
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.source?.name?.toLowerCase().includes(search.toLowerCase())
    );

    if (localResults.length > 0) {
      setArticles(localResults);
      return;
    }

    fetch(`https://gnews.io/api/v4/search?q=${search}&lang=en&max=${N}&apikey=${API_KEY}`)
    .then(res => res.json())
    .then(data => {
      if (data.articles) {
        setArticles(data.articles);
      }
    })
    .catch(err => console.error(err));
  }; 



  return (
    <div className="news-container">
      <h1>Top {N} News Headlines</h1>
      
      <div className="search-bar">
    <input
      type="text"
      placeholder="Search by keyword, title, or author..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />

  <button onClick={handleSearch}>
    Search
  </button>
</div>


     <div className="news-container">
  {articles.map((article, index) => (
    <div className="news-card" key={index}>
      {article.image && (
        <img src={article.image} alt={article.title} />
      )}

      <div className="news-content">
        <h2>{article.title}</h2>
        <p>{article.description}</p>

        <span className="news-source">
          {article.source?.name}
        </span>
      </div>
    </div>
  ))}
</div>
    </div>
  );
}

export default App;
