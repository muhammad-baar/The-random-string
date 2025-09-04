const { useState, useEffect } = React;

function Front() {
  const themes = [
    { bg: "grey", text: "red" },
    { bg: "red", text: "grey" },
    { bg: "yellow", text: "green" },
    { bg: "green", text: "yellow" },
  ];

  function getRandomTheme() {
    return themes[Math.floor(Math.random() * themes.length)];
  }

  const [popup, setPopup] = useState(false);
  const [randomString, setRandomString] = useState("");
  const [counter, setCounter] = useState(0);
  const [theme, setTheme] = useState(getRandomTheme());

  useEffect(() => {
    fetchCounter();
  }, []);

  const fetchCounter = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:5000/counter");
      setCounter(res.data.counter);
    } catch (err) {
      console.error("Error fetching counter:", err);
    }
  };

  const handleClick = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:5000/random-string");
      setRandomString(res.data.string);
      setCounter(res.data.counter);
      setPopup(true);
    } catch (err) {
      console.error("Error fetching random string:", err);
    }
  };

  const closePopup = () => {
    setPopup(false);
    setTheme(getRandomTheme());
  };

  const resetCounter = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:5000/reset-counter");
      setCounter(res.data.counter);
    } catch (err) {
      console.error("Error resetting counter:", err);
    }
  };

  return (
    <div
      className="app"
      style={{
        backgroundColor: theme.bg,
        color: theme.text,
      }}
    >
      <div className="center-text">Press the button for the random string</div>
      <button
        className="main-button"
        onClick={handleClick}
        style={{
          backgroundColor: theme.text,
          color: theme.bg,
        }}
      >
        Press
      </button>
      <div className="counter">
        Pressed: {counter} times
        <button 
          className="reset-btn" 
          onClick={resetCounter}
          style={{
            backgroundColor: theme.text,
            color: theme.bg,
            marginLeft: '10px',
            padding: '5px 10px',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '12px'
          }}
        >
          Reset
        </button>
      </div>

      {popup && (
        <div className="popup">
          <div className="popup-content">
            <span className="close-btn" onClick={closePopup}>
              ×
            </span>
            <p>{randomString}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Front;

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Front />);
