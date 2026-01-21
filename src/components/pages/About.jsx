import React from 'react';
import { useNavigate } from 'react-router-dom';

const About = () => {
    const navigate = useNavigate();

    return (
        <div className="flex justify-center items-center min-h-[60vh] animate-[fadeIn_0.5s_ease-out]">
            <div className="bg-card p-12 rounded-2xl border border-border max-w-[600px] text-center shadow-[0_4px_20px_rgba(0,0,0,0.2)]">
                <h1 className="text-3xl font-bold mb-4">About Malabar Connect</h1>
                <p className="mb-6">
                    Malabar Connect is a basic multi-page web application designed to demonstrate simple navigation between pages like <strong>Home</strong>, <strong>About</strong>, and <strong>Users</strong>.
                    Its main purpose is to help users understand how routing/navigation works and how a user list can be displayed using a mock data array.
                    This app is lightweight, easy to use, and perfect for learning page structure in a clean and organized way.
                </p>
                <button
                    className="px-6 py-3 rounded-lg border border-border text-text font-semibold bg-transparent transition-all duration-300 hover:border-primary hover:text-primary"
                    onClick={() => navigate('/')}
                >
                    Go Back Home
                </button>
            </div>
        </div>
    );
};

export default About;
