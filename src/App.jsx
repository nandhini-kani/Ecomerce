import React, { Fragment } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './Home'
import Shop from './Shop'

const App = () => {
  return (
    <Fragment>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Shop" element={<Shop/>}/>
      </Routes>
    </Fragment>
  )
}

export default App
