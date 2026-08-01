import { useState, useEffect } from "react";
import "./App.css";
import { animals } from "./data";

function App() {

const [selectedAnimal, setSelectedAnimal] = useState(animals[0]);

const [flipped, setFlipped] = useState<number | null>(null);

const [selectedStory, setSelectedStory] =
useState<(typeof animals)[0] | null>(null);

const [answer, setAnswer] = useState("");
const [result, setResult] = useState("");

const [counts, setCounts] = useState({
  species: 0,
  countries: 0,
  habitats: 0
});


useEffect(() => {

  let species = 0;
  let countries = 0;
  let habitats = 0;


  const timer = setInterval(() => {

    species += 40;
    countries += 3;
    habitats += 20;


    if (species >= 1200) species = 1200;
    if (countries >= 80) countries = 80;
    if (habitats >= 500) habitats = 500;


    setCounts({
      species,
      countries,
      habitats
    });


    if (
      species === 1200 &&
      countries === 80 &&
      habitats === 500
    ) {
      clearInterval(timer);
    }


  }, 40);


  return () => clearInterval(timer);


}, []);

const checkAnswer = () => {
  if (answer === "Amur Leopard") {
    setResult("✅ Correct! The Amur Leopard is critically endangered.");
  } else {
    setResult("❌ Incorrect. The correct answer is Amur Leopard.");
  }
};

return (

    <div className="app">


      <section className="hero">

        <nav className="navbar">

          <h1>WildGuard</h1>

          <div className="nav-links">
  <a href="#animals">Animals</a>
  <a href="#map">Continents</a>
  <a href="#impact">Impact</a>
  <a href="#donate">Donate</a>
  <a href="#stories">Stories</a>
  <a href="#quiz">Quiz</a>
</div>

        </nav>


        <div className="hero-content">

          <h2>
            Protect Earth's Endangered Animals
          </h2>

          <p>
            Discover wildlife and support global conservation of endangered species.
          </p>

          <a
  href="https://www.worldwildlife.org/"
  target="_blank"
  rel="noopener noreferrer"
>
  <button>
    Explore Wildlife
  </button>
</a>

        </div>

      </section>





      <section id="animals" className="animals-section">

        <h2>
          Endangered Species
        </h2>


        <div className="animal-container">


          <div className="cards">

            {animals.map((animal) => (

              <div
                className="card"
                key={animal.name}
                onClick={() => setSelectedAnimal(animal)}
              >

                <img
                  src={animal.image}
                  alt={animal.name}
                />

                <h3>
                  {animal.name}
                </h3>

                <p>
                  {animal.status}
                </p>

              </div>

            ))}

          </div>





          <div className="details">

            <img
              src={selectedAnimal.image}
              alt={selectedAnimal.name}
            />

            <h2>
              {selectedAnimal.name}
            </h2>

            <p>
              {selectedAnimal.description}
            </p>

            <strong>
              Population: {selectedAnimal.population}
            </strong>

          </div>


        </div>


      </section>







      <section id="map" className="map-section">


        <h2>
          Conservations Around The World
        </h2>


        <p>
          
        </p>



        <div className="map-box">


          <div
            className={`flip-card ${flipped === 1 ? "active" : ""}`}
            onClick={() => setFlipped(flipped === 1 ? null : 1)}
          >

            <div className="flip-inner">

              <div className="flip-front">

                <div className="continent-image">
                  🌎
                </div>

                <h3>
                  Americas
                </h3>

                <p>
                  Click to reveal animals
                </p>

              </div>


              <div className="flip-back">

                <h3>
                  Americas
                </h3>

                <ul>
                  <li>🐆 Jaguar</li>
                  <li>🐢 Sea Turtle</li>
                  <li>🐋 Blue Whale</li>
                </ul>

              </div>

            </div>

          </div>







          <div
            className={`flip-card ${flipped === 2 ? "active" : ""}`}
            onClick={() => setFlipped(flipped === 2 ? null : 2)}
          >

            <div className="flip-inner">


              <div className="flip-front">

                <div className="continent-image">
                  🌍
                </div>

                <h3>
                  Africa
                </h3>

                <p>
                  Click to reveal animals
                </p>

              </div>


              <div className="flip-back">

                <h3>
                  Africa
                </h3>

                <ul>
                  <li>🐘 African Elephant</li>
                  <li>🦏 Black Rhino</li>
                  <li>🦍 Mountain Gorilla</li>
                </ul>

              </div>


            </div>

          </div>







          <div
            className={`flip-card ${flipped === 3 ? "active" : ""}`}
            onClick={() => setFlipped(flipped === 3 ? null : 3)}
          >

            <div className="flip-inner">


              <div className="flip-front">

                <div className="continent-image">
                  🌏
                </div>

                <h3>
                  Asia
                </h3>

                <p>
                  Click to reveal animals
                </p>

              </div>


              <div className="flip-back">

                <h3>
                  Asia
                </h3>

                <ul>
                  <li>🐼 Giant Panda</li>
                  <li>🐆 Amur Leopard</li>
                  <li>🐆 Snow Leopard</li>
                </ul>

              </div>


            </div>

          </div>



        </div>


      </section>







<section id="impact" className="impact">

  <h2>
    Conservation Impact
  </h2>


  <div className="numbers">


    <div className="number-box">

      <h3>
        {counts.species}+
      </h3>

      <p>
        Species Protected
      </p>

    </div>



    <div className="number-box">

      <h3>
        {counts.countries}+
      </h3>

      <p>
        Countries
      </p>

    </div>



    <div className="number-box">

      <h3>
        {counts.habitats}+
      </h3>

      <p>
        Habitats
      </p>

    </div>


  </div>


</section>







      <section id="donate" className="donate">


        <h2>
          ❤️ Help Protect Wildlife
        </h2>


        <p>
          Every contribution helps protect endangered animals,
          restore habitats, and support conservation projects.
        </p>



        <div className="donation-cards">


          <div className="donation-card">

            <div className="donation-icon">
              🌱
            </div>

            <h3>
              Restore Habitats
            </h3>

            <p>
              Support forests, oceans, and ecosystems.
            </p>

          </div>




          <div className="donation-card">

            <div className="donation-icon">
              🐾
            </div>

            <h3>
              Protect Animals
            </h3>

            <p>
              Help endangered species survive.
            </p>

          </div>




          <div className="donation-card">

            <div className="donation-icon">
              🌍
            </div>

            <h3>
              Wildlife Research
            </h3>

            <p>
              Fund conservation science.
            </p>

          </div>


        </div>




        <div className="donation-buttons">

  <a 
    href="https://www.dbs.com.sg"
    target="_blank"
    rel="noopener noreferrer"
  >
    <button>
      Donate $10
    </button>
  </a>


  <a 
    href="https://www.dbs.com.sg"
    target="_blank"
    rel="noopener noreferrer"
  >
    <button>
      Donate $25
    </button>
  </a>


  <a 
    href="https://www.dbs.com.sg"
    target="_blank"
    rel="noopener noreferrer"
  >
    <button>
      Donate $50
    </button>
  </a>

</div>


            </section>





      <section id="stories" className="stories">

  <h2>Animal Stories</h2>

  <p>
    Read fictional diary entries inspired by endangered animals.
  </p>

  <div className="story-grid">

    {animals.map((animal) => (

      <div
        className="story-card"
        key={animal.name}
      >

        <img
          src={animal.image}
          alt={animal.name}
          className="story-image"
        />

        <h3>{animal.name}</h3>

        <h4>{animal.status}</h4>

        <p>
          {animal.story.substring(0, 60)}...
        </p>

        <button
          onClick={() => setSelectedStory(animal)}
        >
          Read My Story
        </button>

      </div>

    ))}

  </div>

  {selectedStory && (

    <div
      className="story-overlay"
      onClick={() => setSelectedStory(null)}
    >

      <div
        className="story-popup"
        onClick={(e) => e.stopPropagation()}
      >

        <img
          src={selectedStory.image}
          alt={selectedStory.name}
          className="popup-image"
        />

        <h2>{selectedStory.name}</h2>

        <h4>{selectedStory.status}</h4>

        <p className="popup-story">
          {selectedStory.story}
        </p>

        <button
          onClick={() => setSelectedStory(null)}
        >
          Close Story
        </button>

      </div>

    </div>

  )}

</section>   

<section id="quiz" className="quiz">
  
</section>

<section className="quiz">

  <h2>🐾 Wildlife Quiz</h2>

  <p>
    Which of these animals is classified as <strong>Critically Endangered</strong>?
  </p>

  <div className="quiz-options">

    <button
      className={answer === "African Elephant" ? "selected" : ""}
      onClick={() => setAnswer("African Elephant")}
    >
      African Elephant
    </button>

    <button
      className={answer === "Giant Panda" ? "selected" : ""}
      onClick={() => setAnswer("Giant Panda")}
    >
      Giant Panda
    </button>

    <button
      className={answer === "Amur Leopard" ? "selected" : ""}
      onClick={() => setAnswer("Amur Leopard")}
    >
      Amur Leopard
    </button>

    <button
      className={answer === "Snow Leopard" ? "selected" : ""}
      onClick={() => setAnswer("Snow Leopard")}
    >
      Snow Leopard
    </button>

  </div>

  <button
    className="submit-btn"
    onClick={checkAnswer}
  >
    Submit Answer
  </button>

  {result && (
    <p className="quiz-result">
      {result}
    </p>
  )}

</section>

<footer className="footer">

  <h3>WildGuard</h3>

  <p>
    Protecting wildlife, one species at a time.
  </p>

  <p>
    © 2026 WildGuard Conservation
  </p>

</footer>


    </div>
  );
}

export default App;
