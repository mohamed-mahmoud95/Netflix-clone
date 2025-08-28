import React, { useEffect, useState } from "react";
import "./Player.css";

import back_arrow_icon from "../../assets/back_arrow_icon.png";
import { useNavigate, useParams } from "react-router-dom";
const Player = () => {
  const navigaton=useNavigate()
  const { id } = useParams();
  const [ApiDate, setApiDate] = useState({
    name: "",
    key: "",
    published_at: "",
    typeof: "",
  });
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjYzE4ZWU3OWNhMjUzNGM3MWYxNzQyZTEzODI4NWFiNCIsIm5iZiI6MTc1NDkwMTU1Mi43MTcsInN1YiI6IjY4OTlhYzMwYzI3YmIzNjk4YmI3MDAxYyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.egnmKIS20AQZioyAq7kvvGuwYlILk7AtQS9KcjPodKg",
    },
  };

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`,
      options
    )
      .then((res) => res.json())
      .then((res) => setApiDate(res.results[0]))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="player">
      <img src={back_arrow_icon} alt="" onClick={()=>navigaton(-2)} />
      <iframe
        width="90%"
        height="90%"
        src={`https://www.youtube.com/embed/${ApiDate.key}`}
        frameborder="0"
        title="trailer"
        allowfullscreen
      ></iframe>
      <div className="player-info">
        <p>{ApiDate.published_at.slice(0, 10)}</p>
        <p>{ApiDate.name} </p>
        <p>{ApiDate.type} </p>
      </div>
    </div>
  );
};

export default Player;
