import React from 'react'

export default function Nav() {
  return (
    <nav class="h-10 bg-black text-white flex justify-around items-center w-full">
        <h1>Logo</h1>
    <ul class="space-x-30">
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Service</a>
        <a href="#">Contact</a>
    </ul>

    <ul class="space-x-5 ">
        <a href="#">Cart</a>
        <a href="#">Wishlist</a>
    </ul>
    </nav>
  )
}
