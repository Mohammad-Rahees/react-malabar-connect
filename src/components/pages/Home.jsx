import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="text-center mt-16 animate-[fadeIn_0.5s_ease-out]">
            <div className="hero-section">
                <h1 className="text-6xl mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-[#a5f3fc]">
                    Welcome to Malabar Connect
                </h1>
                <p className="text-lg">Your simple hub to explore our app, learn what we do, and view registered users—all in one place.</p>
                <div className="mt-8 flex gap-4 justify-center">
                    <button
                        className="px-6 py-3 rounded-lg border-none font-semibold cursor-pointer transition-all duration-300 text-base bg-primary text-white hover:bg-primary-hover hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(100,108,255,0.4)]"
                        onClick={() => navigate('/about')}
                    >
                        Learn More
                    </button>
                    <button
                        className="px-6 py-3 rounded-lg font-semibold cursor-pointer transition-all duration-300 text-base bg-card text-text border border-border hover:border-primary"
                        onClick={() => navigate('/users')}
                    >
                        View Users
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Home;
