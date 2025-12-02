import React from 'react';
import {Link} from 'react-router-dom';
import classes from './Header.module.css';
import {Photo} from '../photos/photo.js';



export default function Header() {
  return (
    <>
      <header>
        <section className={classes.centralbox}>
          <div className={classes.headerComponent}>
            <p>+38 (098) 901 21 02</p>
            <p>+38 (073) 901-21-02</p>
            <a href="">Заказать обратный звонок</a>
          </div>
          <div>
            <a href="/MPage"><img src={Photo.Logo} alt=""/></a>
          </div>
          <div className={classes.rightbox}>
            <div className={classes.inputbut}>
              <input type="text" placeholder='Поиск по сайту'/>
              <button><img src={Photo.Loopa} alt="" /></button>
            </div>
            <button><img src={Photo.User} alt="" /></button>
            <button><img src={Photo.Cart} alt="" /></button>
          </div>
        </section>
        <section className={classes.buttonmenu}>
          <nav>
            <Link to="/Catalog">Каталог</Link>
            <Link to="/">Для мальчиков</Link>
            <Link to="/">Для девочек</Link>
            <Link to="/">Для новорожденных</Link>
            <Link to="/">Распродажа</Link>
            <Link to="/">Попощь</Link>
          </nav>
        </section>
      </header>
    </>
  );
};

