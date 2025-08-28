import React, { useEffect, useRef, useState } from "react";
import "./TitleCrds.css";
import cards_data from "../../assets/cards/Cards_data";
import { Link } from "react-router-dom";

const TitleCrds = ({ title, catagory }) => {
  const [apiData, setApiData] = useState([]);
  const cardsref = useRef();
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjYzE4ZWU3OWNhMjUzNGM3MWYxNzQyZTEzODI4NWFiNCIsIm5iZiI6MTc1NDkwMTU1Mi43MTcsInN1YiI6IjY4OTlhYzMwYzI3YmIzNjk4YmI3MDAxYyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.egnmKIS20AQZioyAq7kvvGuwYlILk7AtQS9KcjPodKg",
    },
  };

  const handlewheel = (event) => {
    event.preventDefault();
    cardsref.current.scrollLeft += event.deltaY;
  };

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${
        catagory ? catagory : "now_playing"
      }?language=en-US&page=1`,
      options
    )
      .then((res) => res.json())
      .then((res) => setApiData(res.results))
      .catch((err) => console.error(err));
    cardsref.current.addEventListener("wheel", handlewheel);
  }, []);
  return (
    <div className="title-cards">
      <h2>{title ? title : "Popular On Netflix"}</h2>
      <div className="card-list" ref={cardsref}>
        {apiData.map((card, index) => {
          return (
            <Link to={`/player/${card.id}`} className="card" key={index}>
              <img
                src={`https://image.tmdb.org/t/p/w500` + card.backdrop_path}
                alt=""
              />
              <p>{card.original_title}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default TitleCrds;
