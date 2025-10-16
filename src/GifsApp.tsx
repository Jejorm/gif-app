import { mockGifs } from "./mock-data/gifs.mock"

export const GifsApp = () => {
  return (
    <>
      {/* Header */}
      <div className="content-center">
        <h1>Gifs search</h1>
        <p>Find and share the perfect gif</p>
      </div>

      {/* Search */}
      <div className="search-container">
        <input type="text" placeholder="Search Gifs" />
        <button>Search</button>
      </div>

      {/* Previous searches */}
      <div className="previous-searches">
        <h2>Previous searches</h2>
        <ul className="previous-searches-list">
          <li>React</li>
          <li>JavaScript</li>
          <li>Node.js</li>
          <li>Python</li>
          <li>Java</li>
        </ul>
      </div>

      {/* Gifs */}
      <div className="gifs-container">
        {
          mockGifs.map(gif => (
            <div key={gif.id} className="gif-card">
              <img src={gif.url} alt={gif.title} />
              <h3>{gif.title}</h3>
              <p>{gif.width}x{gif.height} (1.5MB)</p>
            </div>
          ))
        }
      </div>
    </>
  )
}