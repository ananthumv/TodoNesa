import { useNavigate } from "react-router-dom";

export default function IndexPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col justify-center items-center  bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-900 p-6">
      <div className="text-center max-w-sm animate-fadeIn">
        {/* Heading with water drop animation */}
        <h1 className="text-5xl font-extrabold text-white mb-3 animate-waterDrop">
          TaskFlow
        </h1>

        {/* Short tagline */}
        <p className="text-white text-lg mb-6 animate-slideUp delay-150">
          Organize tasks. Track progress. Stay productive.
        </p>

        {/* Enter button with pulse hover */}
        <button
          onClick={() => navigate("/app")}
          className="
            px-8 py-3 text-lg font-semibold text-white
            bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400
            rounded-2xl shadow-lg
            hover:scale-105 hover:animate-pulse
            active:scale-95
            transition-all duration-300
          "
        >
          Enter App
        </button>
      </div>

      {/* Optional floating drops animation */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <span className="drop animate-drop" style={{ left: '20%', animationDelay: '0s' }} />
        <span className="drop animate-drop" style={{ left: '50%', animationDelay: '0.5s' }} />
        <span className="drop animate-drop" style={{ left: '80%', animationDelay: '1s' }} />
      </div>
    </div>
  );
}
