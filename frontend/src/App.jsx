import { useState , useRef } from "react";
import "./App.css";


export default function App() {
  const [step, setStep] = useState(0);

  const audioRef = useRef(null);
  const hasPlayed = useRef(false);

  const nextStep = () => {
    if (!hasPlayed.current && audioRef.current) {
      audioRef.current.play();
      hasPlayed.current = true;
    }

    if (step < 4) setStep(step + 1);
  };

  return (
    <div className="container" onClick={nextStep}>
       <audio ref={audioRef} src="/romantic.mp4" loop />
      {step === 0 && (
        <div className="screen">
          <h2>Today is your birthday,</h2>
          <h3>so I made this for your 💖</h3>
          <p className="hint">(Tap anywhere)</p> 
        </div>
      )}

      {step === 1 && (
        <div className="card">
          <img
            src="https://media.giphy.com/media/3oriO0OEd9QIDdllqo/giphy.gif"
            alt="loading"
          />
          <p>Loading your birthday surprise...</p>
          <p className="hint">(Tap to continue)</p>
        </div>
      )}

      {step === 2 && (
        <div className="card">
          <h2>🎀 My Ruba  was born today 🎂</h2>
          <h2>🎀 I love and like you so much 🎂</h2>
          <p className="hint">(Tap to continue)</p>
        </div>
      )}

      {step === 3 && (
        <div className="card">
          <h2>🎂 Tap anywhere to cut the cake</h2>
          <img
            src="https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif"
            alt="cake"
          />
        </div>
      )}

{step === 4 && (
  <div className="card">
    <h2>💌 A Special Message</h2>
    <p>
      Happy Birthday my love ❤️ <br /><br />
      Aaj ka din mere liye sabse special hai,  
      kyunki aaj ke din meri zindagi ka sabse khoobsurat hissa id duniya me aaya  tha 💖 <br /><br />

      8 saal ho gaye hume saath, aur har ek din tumhare saath aur bhi zyada khoobsurat lagta hai 🥺 <br /><br />

      Tum sirf meri zindagi  nahi ho,  
      tum meri aadat ho, meri khushi ho, meri sukoon ho ✨ <br /><br />

      Main bas itna chahta hoon ki tum hamesha muskurati raho,  
      aur main hamesha tumhare saath rahoon ❤️ <br /><br />

      InshaAllah humesha saath rahenge 🤲 <br />
      I love you so much Ruba 💕
    </p>
  </div>
)}
      
    </div>
    
  );
}