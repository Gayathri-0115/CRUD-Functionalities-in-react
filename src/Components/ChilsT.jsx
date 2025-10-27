import React, { useContext } from 'react';
import { ContextVar } from '../App';

const ChilsT = () => {

    const name = useContext(ContextVar);

  return (
    <div>
        <h4>{name}</h4>
        <h4>Component Three</h4>
    </div>
  )
}

export default ChilsT