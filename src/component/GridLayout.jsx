import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { setErrors, setResults, setLoading } from '../store/features/searchSlice'
import { fetchPhotos, fetchvideos } from '../apis/fetchApis';
import GridBox from "./GridBox"

const GridLayout = () => {
  const query = useSelector((state) => state.search.Query);
  const activeTab = useSelector((state => state.search.ActiveTab));
  const results = useSelector((state) => state.search.Results);
  const erros = useSelector((state) => state.search.Error);
  const loading = useSelector((state) => state.search.Loading)

  const getData = async () => {
    try {
      if (!query) return;

      let data = [];
      dispatch(setLoading());
      if (activeTab === "Photos") {
        const res = await fetchPhotos(query);
        data = res.results.map((item) => ({
          id: item.id,
          type: 'photo',
          title: item.alt_description,
          thumbnail: item.urls.small,
          src: item.urls.full,
          url: item.links.html
        }))

        console.log(data);
        dispatch(setResults(data));

      } else if (activeTab === "Videos") {
        const res = await fetchvideos(query);

        data = res.videos.map((item) => ({
          id: item.id,
          type: 'video',
          title: item.user.name || 'video',
          thumbnail: item.image,
          src: item.video_files[0].link,
          url: item.url
        }))
        dispatch(setResults(data));
        console.log(data);

      }

    } catch (error) {
      dispatch(setErrors(error.message))
    }
  }

  useEffect(() => {
    getData();
  }, [activeTab, query])

  const dispatch = useDispatch();

  if (erros) return <h1>Error</h1>
  if (loading) return <h1 className='text-center mt-10'>Loading...</h1>

  return (


    <div className='flex gap-5 justify-center mt-5 flex-wrap'>
      {results.length > 0 ? (

        results.map((item) => (
          <div key={item.id}>
            <GridBox item={item} />
          </div>
        ))

      ) : (

        <div>Search Something</div>

      )}
    </div>
  )
}

export default GridLayout
