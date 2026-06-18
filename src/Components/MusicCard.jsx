import { Link } from "react-router-dom";

export default function MusicCard({ music }) {
  return (
    <div
      style={{
        background: "#202020",
        borderRadius: "15px",
        overflow: "hidden",
      }}
    >
      <img
        src={music.image}
        alt={music.title}
        style={{
          width: "100%",
          height: "220px",
          objectFit: "cover",
        }}
      />

      <div style={{ padding: "15px" }}>
        <h2>{music.title}</h2>

        <p>{music.artist}</p>

        <Link
          to={`/detail/${music.id}`}
          style={{
            background: "#1DB954",
            color: "white",
            padding: "10px 15px",
            borderRadius: "8px",
            textDecoration: "none",
          }}
        >
          Play Music
        </Link>
      </div>
    </div>
  );
}