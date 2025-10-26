import Header from './Header.tsx'
import Main from "./Main.tsx";
import Footer from "./Footer.tsx";

const AppContainer = () => {
    return (
        <div className="min-h-screen flex flex-col bg-green-500">
            <Header />
            <Main />
            <Footer />
        </div>
    );
};

export default AppContainer;