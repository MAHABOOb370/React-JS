import React from 'react'
import useCounter from './useCounter'

const Child = () => {
    const {count,handleAdd} = useCounter()
  return (
    <div>
      <h2>{count} Child</h2>
      <button onClick={handleAdd}>Add</button>
    </div>
  )
}

export default Child
