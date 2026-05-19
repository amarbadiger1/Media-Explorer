import React from 'react'
import { setActiveTab } from '../store/features/searchSlice'
import { useDispatch, useSelector } from 'react-redux'

const TabsBtn = () => {

  const dispatch = useDispatch();
  const activeTab = useSelector((state) => state.search.ActiveTab)
  const tabs = ["Photos", "Videos"]

  return (
    <div className='flex justify-center gap-4'>

      {tabs.map((item, idx) => (
        <button key={idx}
          className={` ${activeTab === item ? 'bg-blue-500' : 'bg-gray-800'} cursor-pointer  text-white py-2 px-4 rounded`}
          onClick={
            () => {
              dispatch(setActiveTab(item))
            }
          }>{item}</button>
      ))}
    </div>
  )
}

export default TabsBtn
