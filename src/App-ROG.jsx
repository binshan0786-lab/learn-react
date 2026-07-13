// import NavBar from "./Components/NavBar"
// import 'bootstrap/dist/css/bootstrap.min.css'
// import Home from "./Pages/HOME"
// import Banner from "./Components/Banner"
// import Content from "./Pages/Contents"

// import FormPage from "./Pages/FormPage"
// import Tablee from "./Components/tablee"
// import Samplee from "./Components/samplee"
// import UseStatee from "./Components/samplee"
// import OObject from "./UseState/OObject"
// import Maap from "./UseState/Maap"
// import 'bootstrap/dist/css/bootstrap.min.css';
// import UseEffecttExample from "./Components/UseEffecttExample"
// import FetchApi from "./Components/FetchApi"
// import Prop1 from "./Components/Prop1"
// import Proops1 from "./Components/Proops1"
// import Proops2 from "./Components/Proops2"
// import UseNavigation from "./Components/UseNavigation"
// // import Fetching from "./Components/fetching"
// // import Prop1 from "./Components/prop1"

// const App = () => {


//   return (
//     <>
//       {/* <NavBar /> */}
//       {/* <Home/>
//       <Banner/>
//       <Content/>
//       <FormPage/>
//      <Tablee/>
//      <UseStatee/>
//      <OObject/>
//      <Maap/>
//      <UseEffecttExample/> */}

//       {/* <FetchApi/> */}
//       {/* <Prop1 /> */}

// {/* <Fetching />  */}
//       {/* <Proops1/> */}
//       {/* <Proops2/> */}

//       <UseNavigation />

//     </>
//   )
// }

// export default App


import NavBar from "./Components/NavBar"
import 'bootstrap/dist/css/bootstrap.min.css'
import Home from "./Pages/HOME"
import Banner from "./Components/Banner"
import Content from "./Pages/Contents"

import FormPage from "./Pages/FormPage"
import Tablee from "./Components/tablee"
import Samplee from "./Components/samplee"
import UseStatee from "./Components/samplee"
import OObject from "./UseState/OObject"
import Maap from "./UseState/Maap"
import 'bootstrap/dist/css/bootstrap.min.css';
import UseEffecttExample from "./Components/UseEffecttExample"
import FetchApi from "./Components/FetchApi"
// import Fetching from "./Components/fetching"
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Prop1 from "./Components/Prop1"
import UseNavigation from "./Components/UseNavigation"
import Fetching from "./Components/Fetching"
import UseParams from "./Components/UseParams"
import UsenavigateProject from "./Components/UsenavigateProject"
import UseparamsProject from "./Components/UseparamsProject"
import UseContext from "./Components/UseContext"
import Thememode from "./Components/ThemeProvider"
import ThemeProvider from "./Components/ThemeProvider"
// import Prop1 from "./Components/prop1"

const App = () => {


  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<NavBar />} />
          <Route path="/banner" element={<Banner/>} />
          <Route path="/home" element={<Home />} />
          <Route path="/fetching" element={<Fetching />} /> 
          <Route path="/" element={<Prop1 />} />
          <Route path="/" element={<UseNavigation/>}/>
          <Route path="/name" element={<FetchApi />} />
          <Route path="/param/:place" element={<UseParams />} />
          <Route path="/" element={<Prop1 />} />
          <Route path="/" element={<UsenavigateProject />} />
          <Route path="/paramss/:id" element={<UseparamsProject />} />
          <Route path="/context" element={<UseContext />} />
          <Route path="/table" element={<Tablee/>} />
          <Route path="/theme" element={<ThemeProvider/>} />

        </Routes>
      </BrowserRouter>



    </>
  )
}

export default App