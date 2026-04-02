import React from 'react'

const Button = (props) => {
  return (
      <button className = "bg-[#9c2142] text-black px-6 py-3 rounded-full font-semibold hover:brightness-110 transition"> {props.content}</button>
  )
}

export default Button
