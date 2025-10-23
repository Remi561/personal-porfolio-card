import React from 'react'

const Card = ({children, className}) => {
  return (
      <div className={`px-4 py-3 rounded-md bg-slate-200/20 flex flex-col  h-full justify-center ${className}`}>
          {children}
    </div>
  )
}

export default Card