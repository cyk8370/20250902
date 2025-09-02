import React, { useState } from 'react'

const header_Nav = [
  {
    title: "intro",
    url: "#intro",
  },
  {
    title: "skill",
    url: "#skill",
  },
  {
    title: "site",
    url: "#site",
  },
  {
    title: "portfolio",
    url: "#port",
  },
  {
    title: "contact",
    url: "#contact",
  },
  {
    title: "more",
    url: "#more",
  },
]

const Header = () => {

  const [show, setShow] = useState(false);


  const toggleMenu = () => {
    setShow((pshow)=>!pshow);
  }


  return (
    <header id='header' role='banner'>
      <div className="header_inner">
        <div className="header_logo">
          <a href="/">
            portfolio <em>react</em>
          </a>
        </div>
        <nav className={`header_nav ${show ? "show":""}`} role='navigation' aria-label='메인메뉴'>
          <ul>

            {header_Nav.map((nav, key) => (
              <li key={key}><a href={nav.url}>{nav.title}</a></li>
            ))}
          </ul>
        </nav>
        <div
          className="header_nav_mobile"
          id='headerToggle'
          aria-controls='햄버거메뉴'
          aria-expanded={show ? "true" : "false"}
          role='button'
          tabIndex="0"
          onClick={toggleMenu}
        >
          <span></span>
        </div>
      </div>
    </header>
  )
}

export default Header