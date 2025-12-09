import { Route,  Routes } from "react-router-dom"
import Nevigation from "./componet/common/Nevigation"
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function App() {
  return(
    <>
      <Routes>
        <Route path={'/'} element={<Nevigation />} />
      </Routes>
    </>
  )
}
export default App