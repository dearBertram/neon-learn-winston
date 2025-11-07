import React from 'react';

const Footer: React.FC = () => {

    return (
        <footer className="py-4 px-6 bg-blue-100 shadow-inner text-xs text-gray-500 text-center">
            © {new Date().getFullYear()} [Neon Nation Boilerplate]. Built with Vite + React + Tailwind CSS
        </footer>
    )
}

export default Footer