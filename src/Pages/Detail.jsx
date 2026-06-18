import { useParams, Link } from "react-router-dom";
import Navbar from "../Components/Navbar";
import { musics } from "../Data/music";

export default function Detail() {
  const { id } = useParams();

  const music = musics.find(
    (item) => item.id === Number(id)
  );

  return (
    <>
      <Navbar />

      <div
        style={{
          minHeight: "100vh",
          background: "#181818",
          color: "white",
          padding: "30px",
        }}
      >
        <Link
          to="/"
          style={{
            color: "#1DB954",
            textDecoration: "none",
          }}
        >
          ← Kembali
        </Link>

        <div
          style={{
            maxWidth: "800px",
            margin: "30px auto",
          }}
        >
          <img
            src={music.image}
            alt={music.title}
            style={{
              width: "100%",
              borderRadius: "15px",
            }}
          />

          <h1>{music.title}</h1>

          <h3>{music.artist}</h3>

          <p>
            Dengarkan lagu langsung dari Spotify.
          </p>

          <div style={{ marginTop: "30px" }}>
               <iframe
  width="100%"
  height="400"
  src={`https://www.youtube.com/embed/${music.youtubeId}`}
  title="YouTube Player"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowFullScreen
></iframe>
          </div>
        </div>
      </div>
    </>
  );
}