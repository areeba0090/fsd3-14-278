import React from 'react'

function SeriesList() {
  return (
    <>
    <h1>Series List are: total {series.length} found</h1>
        {series.map((item)=>(
            <Series{...item}/>
        ))}
    </>
  );
}

export default SeriesList