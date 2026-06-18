import Navbar from "../Components/Navbar";
import MusicCard from "../Components/MusicCard";
import { musics } from "../Data/Music";

export default function Home() {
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
        <h1
          style={{
            textAlign: "center",
            marginBottom: "40px",
          }}
        >
          🎧 MOP Music Player
        </h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(250px,1fr))",
            gap: "20px",
          }}
        >
          {musics.map((music) => (
            <MusicCard
              key={music.id}
              music={music}
            />
          ))}
        </div>
      </div>
    </>
  );
}