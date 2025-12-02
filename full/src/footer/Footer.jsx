import React from 'react';
import {Link} from 'react-router-dom';
import classes from './Footer.module.css';
import {Photo} from '../photos/photo.js';



export default function Footer() {
  return (
    <>
    <footer>
        <div className={classes.centerfoot}>
          <div className={classes.verxinfobox}>
            <div>
              <p id={classes.hihgtext}>Информация</p>
              <p>О нас</p>
              <p>Новости</p>
              <p>Правила пользования</p>
              <p>Сертификаты качества</p>
            </div>
            <div>
              <p id={classes.hihgtext}>Помощь</p>
              <p>Условия заказа</p>
              <p>Оплата товара</p>
              <p>Доставка</p>
              <p>Таблица размеров</p>
              <p>Вопросы и ответы</p>
            </div>
            <div>
              <p id={classes.hihgtext}>Разделы сайта</p>
              <p>Каталог</p>
              <p>Для мальчиков</p>
              <p>Для девочек</p>
              <p>Ясельный трикотаж</p>
              <p>Карта сайта</p>
            </div>
            <div>
              <p id={classes.hihgtext}>Личный кабинет</p>
              <p>Вход</p>
              <p>Регистрация</p>
            </div>
            <div>
              <p id={classes.hihgtext}>Связатсья с нами</p>
              <p>+38 (098) 901-21-02</p>
              <p>+38 (073) 901-21-02</p>
              <p>Полтавская область, г.Кременчуг</p>
              <p>e-mail: office@katlen.com</p>
              <button>Обратная связь</button>
            </div>
          </div>
          <div className={classes.nizinfobox}>
            <div>
              <p>©Интернет-магазин детской одежды «Катлен» 2005-2022</p>
            </div>
            <div className={classes.society}>
              <img src={Photo.facebook} alt="" />
              <img src={Photo.youtube} alt="" />
              <img src={Photo.instagram} alt="" />
            </div>
            <div className={classes.banks}>
              <img src={Photo.mastercard} alt="" />
              <img src={Photo.visa} alt="" />
              <img src={Photo.liqapay} alt="" /> 
            </div>
          </div>
        </div>
    </footer>
    </>
    );
};
