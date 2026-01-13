// app/page.tsx or pages/index.tsx
import Head from "next/head";
import collectionsData from "../public/collections.json";
import "./page.css"

export const config = { amp: true };

export default function HomePage() {
  return (
    <>
      <Head>
        <title>Brand Collections</title>
        <meta name="viewport" content="width=device-width,minimum-scale=1,initial-scale=1" />

        {/* Core AMP library */}
        <script async src="https://cdn.ampproject.org/v0.js"></script>

        {/* AMP components you want */}
        <script async custom-element="amp-selector" src="https://cdn.ampproject.org/v0/amp-selector-0.1.js"></script>
        <script async custom-element="amp-lightbox" src="https://cdn.ampproject.org/v0/amp-lightbox-0.1.js"></script>
        <script async custom-element="amp-video" src="https://cdn.ampproject.org/v0/amp-video-0.1.js"></script>
        <script async custom-element="amp-list" src="https://cdn.ampproject.org/v0/amp-list-0.1.js"></script>
        <script async custom-template="amp-mustache" src="https://cdn.ampproject.org/v0/amp-mustache-0.2.js"></script>
        <script async custom-element="amp-story-player" src="https://cdn.ampproject.org/v0/amp-story-player-0.1.js"></script>

        <style amp-custom>{`
          body { font-family: 'Inter', sans-serif; background: #fff; color: #0f172a; margin:0; padding:0; }
          main { display: flex; flex-wrap: wrap; justify-content: center; gap: 20px; padding: 20px; }
          a { display: block; border-radius: 12px; overflow: hidden; position: relative; width: 300px; height: 580px; }
          .overlay { position: absolute; bottom:0; left:0; right:0; padding:8px; background: rgba(0,0,0,0.5); color:#fff; font-weight:500; }
        `}</style>
      </Head>

      {/* Banner */}
      <header className="banner">
        <img
          src="https://t4.ftcdn.net/jpg/02/79/67/37/360_F_279673798_itmQUSrwFy7mldM3eqyZ5McwhHaNSds0.jpg"
          alt="Banner"
          layout="fill"
          object-fit="cover"
          height="300px"
          width="1680px"
        ></img>
      </header>

      {/* Profile Section */}
      <section className="profile-section">
        <div className="profile-content">
          <div className="avatar-wrapper">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_IQneRIupp8lCXj1BIidmpM0h31h6BJnFng&s"
              alt="Test User"
              layout="fill"
              object-fit="cover"
              height="100%"
              width="100%"
            ></img>
          </div>
          <div className="profile-info">
            <div>
              <h1>Test User</h1>
              <p>Stories Collection</p>
            </div>
            <a href="#" className="btn-primary">View Profile</a>
          </div>
        </div>
      </section>
      <main style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "20px" }}>


        {collectionsData.collections.map((col) => {
          const firstStory = col.stories[0];
          const thumbnail = firstStory.url || firstStory.url; // fallback to video

          return (
            <amp-story-player
              key={col.id}
              width="300"
              height="580"
              layout="fixed"
              style={{ margin: "10px", borderRadius: "12px", overflow: "hidden" }}
            >
              <a href={`/collection/${col.id}`} title={col.name}>
                <img
                  src={`${col.id}.png`}
                  width="300"
                  height="500px"
                  layout="responsive"
                  object-fit="cover"
                  alt={`${col.name} thumbnail`}
                ></img>
              </a>
            </amp-story-player>

          );
        })}
      </main>

    </>
  );
}
