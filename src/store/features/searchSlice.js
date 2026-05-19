import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
    name: "search",
    initialState: {
        Query: "Nature",
        Results: [],
        ActiveTab: "Photos",
        Loading: false,
        Error: "",
        ClearResults: [],
    },
    reducers: {
        setQuery: (state, action) => {
            state.Query = action.payload
        },
        setResults: (state, action) => {
            state.Results = action.payload;
            state.Loading = false;
        },
        setActiveTab: (state, action) => {
            state.ActiveTab = action.payload;
        },
        setLoading: (state) => {
            state.Loading = true;
            state.Error = null;
        },
        clearResults: (state) => {
            state.ClearResults = [];
        },
        setErrors: (state, action) => {
            state.Error = action.payload;
            state.Loading = false;
        }
    }
})

export const { setResults, setErrors, setActiveTab, setLoading, clearResults, setQuery } = searchSlice.actions;

export default searchSlice.reducer;