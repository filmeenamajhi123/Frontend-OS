import { FcTodoList } from "react-icons/fc";
import { IoChatbubbleEllipses } from "react-icons/io5";
import { MdEmojiEmotions, MdEmail, MdOutlineQuiz } from "react-icons/md";
import { GiSandSnake } from "react-icons/gi";
import { DiChrome } from "react-icons/di";
import { TiWeatherPartlySunny } from "react-icons/ti";
import { FaYoutube, FaDiceSix, FaCalculator } from "react-icons/fa";
import { SlCalender } from "react-icons/sl";

import "./Home.css";

const Home = () => {
  return (
    <div className="home">
      <header className="top-bar">
        <div className="logo">☁ CloudOS</div>
        <div className="top-icons">
          <span className="icon">🔍</span>
          <span className="icon">⚙️</span>
          <span className="user">filmeena123@gmail.com</span>
        </div>
      </header>

      <div className="button-grid">
        <a href="https://filmeenamajhi123.github.io/Todo-List-App/" target="_blank" rel="noreferrer"> 
          <button><FcTodoList size={40} /> <span>TodoList</span></button>
        </a>
        <a href="https://filmeenamajhi123.github.io/NavGuru-Mentor/" target="_blank" rel="noreferrer">
          <button><IoChatbubbleEllipses size={40} /> <span>ChatBot</span></button>
        </a>
        <a href="https://filmeenamajhi123.github.io/Analyze-Emotion-App/" target="_blank" rel="noreferrer">
          <button><MdEmojiEmotions size={40} /> <span>Emotion</span></button>
        </a>
        <a href="https://filmeenamajhi123.github.io/Snake-Game-App/" target="_blank" rel="noreferrer">
          <button><GiSandSnake size={40} /> <span>SnakeGame</span></button>
        </a>
        <a href="https://www.google.com/chrome/" target="_blank" rel="noreferrer">
          <button><DiChrome size={40} /> <span>Chrome</span></button>
        </a>
        <a href="https://filmeenamajhi123.github.io/Quiz-App/" target="_blank" rel="noreferrer">
          <button><MdOutlineQuiz size={40} /> <span>QuizApp</span></button>
        </a>
        <a href="https://filmeenamajhi123.github.io/Weather-App/" target="_blank" rel="noreferrer">
          <button><TiWeatherPartlySunny size={40} /> <span>Weather</span></button>
        </a>
        <a href="https://filmeenamajhi123.github.io/Dise--project/" target="_blank" rel="noreferrer">
          <button><FaDiceSix size={40} /> <span>DiceGame</span></button>
        </a>
        <a href="https://www.youtube.com/" target="_blank" rel="noreferrer">
          <button><FaYoutube size={40} /> <span>YouTube</span></button>
        </a>
        <a href="https://mail.google.com/" target="_blank" rel="noreferrer">
          <button><MdEmail size={40} /> <span>Email</span></button>
        </a>
        <a href="https://calendar.google.com/" target="_blank" rel="noreferrer">
          <button><SlCalender size={40} /> <span>Calendar</span></button>
        </a>
        <a href="https://calculator.apps.chrome/" target="_blank" rel="noreferrer">
          <button><FaCalculator size={40} /> <span>Calculator</span></button>
        </a>
      </div>

      <footer className="footer">
        <p>© 2025 CloudOS. Made with ❤️ by <a href="https://github.com/filmeenamajhi123" target="_blank" rel="noreferrer">Filmeena Majhi and Arti Bhagat</a></p>
     </footer>
    </div>
  );
};

export default Home;
