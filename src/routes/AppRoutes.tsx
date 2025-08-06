import { Routes, Route } from "react-router-dom";
import Home from "../pages/home/Home";

const AppReoutes = () => {
    return(
        <Routes>
            <Route path="/" element={<Home/>} />
        </Routes>
    );
};

export default AppReoutes;