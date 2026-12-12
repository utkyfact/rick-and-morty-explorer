import { Route, Routes } from "react-router"
import Layout from "./components/Layout"
import HomePage from "./pages/HomePage"
import Character from "./pages/Character"
import Location from "./pages/Location"
import Episode from "./pages/Episode"
import CharacterDetail from "./pages/CharacterDetail"
import LocationDetail from "./pages/LocationDetail"
import EpisodeDetail from "./pages/EpisodeDetail"
import NotFound from "./pages/NotFound"


function App() {

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />

        <Route path="/character" element={<Character />} />
        <Route path="/character/:id" element={<CharacterDetail />} />

        <Route path="/location" element={<Location />} />
        <Route path="/location/:id" element={<LocationDetail />} />

        <Route path="/episode" element={<Episode />} />
        <Route path="/episode/:id" element={<EpisodeDetail />} />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
