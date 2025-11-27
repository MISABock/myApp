import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import StockList from "./StockList";
import MyData from "./MyData";
import Settings from "./Settings";
import WatchList from "./WatchList";
import LogoutSuccessPage from "./LogoutSuccessPage"; // <--- import hinzufügen
import HistoryData from "./HistoryData";
import Register from "./Register";
import Login from "./login";
import PersonalInfo from "./PersonalInfo";  

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/home/:id" element={<Home />} />
        <Route path="/home/:id/stocklist" element={<StockList />} />
        <Route path="/home/:id/mydata" element={<MyData />} />
        <Route path="/home/:id/settings" element={<Settings />} />
        <Route path="/home/:id/watchlist" element={<WatchList />} />
        <Route path="/home/:id/historyData" element={<HistoryData />} />
        <Route path="/logout-success" element={<LogoutSuccessPage />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} /> 
        <Route path="/home/:id/personalinfo" element={<PersonalInfo />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
