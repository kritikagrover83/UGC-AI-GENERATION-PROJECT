import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import SoftBackdrop from "./components/SoftBackdrop";
import Footer from "./components/Footer";
import LenisScroll from "./components/lenis";
import { Route, Routes } from "react-router-dom";
import MyGeneration from "./pages/MyGeneration";
import Loading from "./pages/Loading";
import Plans from "./pages/Plans";
import Generator from "./pages/Generator";
import Community from "./pages/Community";
import Result from "./pages/result";
import SignIn from "./pages/SignIn";

function App() {
  return (
    <>
      <SoftBackdrop />
      <LenisScroll />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/my-generate" element={<Generator />} />
        <Route path="/result/:projectId" element={<Result />} />
        <Route path="/my-generation" element={<MyGeneration />} />
        <Route path="/community" element={<Community />} />
        <Route path="/loading" element={<Loading />} />
        <Route path="/plans" element={<Plans />} />
      </Routes>

      <Footer />
    </>
  );
}
export default App;
