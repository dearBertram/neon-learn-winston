import React from 'react';

const Footer: React.FC = () => {

    return (
        <footer className="py-4 px-6 bg-white/80 shadow-inner text-xs text-gray-800 text-center">
            © {new Date().getFullYear()} [Neon Nation Boilerplate]. Built with Vite + React + Tailwind CSS
        </footer>
    )
}

export default Footer