import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import {setQuery } from '../store/features/searchSlice';

const SearchBar = () => {
    const dispatch = useDispatch();
    const asd = useSelector((state) => state.search.Query);
    const [search, setSearch] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(setQuery(search));
    }

    return (
        <div className='py-5'>
            <form onSubmit={handleSubmit} className='flex justify-center gap-5'>
                <input
                    className='border border-white text-white w-9/12 p-2 rounded outline-none text-xl'
                    type="text"
                    value={search}
                    placeholder='Enter Anything'
                    onChange={(e) => {
                        setSearch(e.target.value);
                    }} />
                <button className='cursor-pointer bg-gray-800 text-white py-2 px-4 rounded'>Search</button>
            </form>
        </div>
    )
}

export default SearchBar
