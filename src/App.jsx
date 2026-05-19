import React from 'react'
import { fetchPhotos, fetchvideos } from "./apis/fetchApis.js"
import SearchBar from './component/SearchBar.jsx';
import TabsBtn from './component/TabsBtn.jsx';
import GridLayout from './component/GridLayout.jsx';

const App = () => {
  return (
    <div className='min-h-screen text-white bg-gray-950'>
      <SearchBar/>
      <TabsBtn/>
      <GridLayout/>
    </div>
  )
}

export default App
