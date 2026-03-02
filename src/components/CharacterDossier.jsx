import { useEffect, useState } from "react";

export const CharacterDossier = () => {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");
  const [image, setImage] = useState("");
  const [isDead, setIsDead] = useState(false);

  const [charId, setCharId] = useState(1);

  function getChar(id) {
    fetch(`https://rickandmortyapi.com/api/character/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          alert("Character not found");
          return;
        }
        setName(data.name);
        setStatus(data.status);
        setImage(data.image);
        setIsDead(data.status === "Dead");
      })
      .catch((err) => {
        console.log(err);
      });
  }

  useEffect(() => {
    getChar(1);
  }, []);

  function fetchChar() {
    getChar(charId);
  }

  function toggleStat() {
    if (status === "Dead") {
      setStatus("Alive");
      setIsDead(false);
    } else {
      setStatus("Dead");
      setIsDead(true);
    }
  }

  return (
    <div className={isDead ? "card card-dead" : "card"}>
      <img
        className={isDead ? "card-image image-dead" : "card-image"}
        src={image}
        alt={name}
      />

      <h2>{name}</h2>
      <p>Status: {status}</p>

      <div className="controls">
        <input
          type="number"
          value={charId}
          onChange={(e) => setCharId(e.target.value)}
        />

        <button onClick={fetchChar}>Fetch Character</button>
        <button onClick={toggleStat}>Toggle Status</button>
      </div>
    </div>
  );
};
