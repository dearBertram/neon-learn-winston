import React from 'react';

const Main: React.FC = () => {

    return (
        <main className="flex-1 flex items-center justify-center bg-blue-500 px-4 border-b-2 border-pink-100">
            <div className="w-full max-w-3xl rounded-2xl p-8 min-h-[60vh] flex flex-col items-center justify-center">
                <div className="text-center text-gray-500 opacity-70">
                    <p className="text-xl mb-2">[Main Content Placeholder]</p>
                </div>
            </div>
        </main>
    )
}

export default Main