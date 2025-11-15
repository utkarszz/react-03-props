import React from 'react'

import Card from './components/Card'

const App = () => {
  return (
    <div className='parent'>

      
      
      <Card user='Utkarsh-1' age={18} img='https://images.unsplash.com/photo-1756698159641-744faaed219f?q=80&w=1175&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'/>
      <Card user='Utkarsh-2' age={19} img='https://images.unsplash.com/photo-1762205907900-1e651d68afd2?q=80&w=692&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'/>
       <Card user='Utkarsh-3' age={17} img='https://images.unsplash.com/photo-1713325803954-722cd5c99046?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'/>

      
    </div>



  )
}

export default App

