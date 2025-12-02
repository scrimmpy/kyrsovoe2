import React from 'react';
import classes from './Mpage.module.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import {Photo} from '../photos/photo.js';
import {Link} from 'react-router-dom';
import Card from '../Card/Card.jsx';
import { mainPageCardData } from '../Card/data.js';

import 'swiper/css';
import 'swiper/css/navigation';

export default function Header() {
  return (
    <section className={classes.MainSwip}>
      <div className={classes.CetralSee}>
        <Swiper
          modules={[Navigation]}
          navigation
          loop={true}
          autoplay={true}
          className={classes.mySwiper}
        >
          <SwiperSlide>
            <img
              src={Photo.photo1}
              alt=""
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </SwiperSlide>

          <SwiperSlide>
            <img
              src={Photo.photo1}
              alt=""
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </SwiperSlide>

          <SwiperSlide>
            <img
              src={Photo.photo1}
              alt=""
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </SwiperSlide>
        </Swiper>
      </div>
      <div className={classes.threecard}>
          <div className={classes.card}>
            <button className={classes.btn}><p>Для мальчиков</p> →</button>
          </div>
          <div className={classes.card2}>
            <button className={classes.btn}><p>Для девочек</p> →</button>
          </div>
          <div className={classes.card3}>
            <button className={classes.btn}><p>Для новорожденных</p> →</button>
          </div>
      </div>
      <div className={classes.Fboxcard}>
          <p>Новинки</p>
        <div className={classes.FboxCenter}>
          {mainPageCardData.map((item) => ( 
            < Card key={item.id} item={item} /> 
          ))}   
        </div>
        <div className={classes.Fboxbutt}>
          <button>Все новинки</button>
        </div>
      </div>
      <div className={classes.FourButt}>
          <div className={classes.CFourbutt}>
            <button id={classes.b1}>Каталог</button>
            <button id={classes.b2}>Костюм/комплект</button>
            <button id={classes.b3}>Платья</button>
            <button id={classes.b4}>Пижамы</button>
          </div>
      </div>
      <div className={classes.Fboxcard}>
          <p>Хиты продаж</p>
        <div className={classes.FboxCenter}>
          {mainPageCardData.map((item) => ( 
            < Card key={item.id} item={item} /> 
          ))}   
        </div>
        <div className={classes.Fboxbutt}>
          <button>Все новинки</button>
        </div>
      </div>
      <div className={classes.InfoPole}>
        <div className={classes.twopole}>
          <div className={classes.Fpole}>
            <p id={classes.pole1}>Детская одежда оптом</p>
            <p id={classes.pole11}>Детская одежда оптом от производителя официальный сайт Катлен – это только качественные вещи, которые предоставляет ведущая украинская фабрика, способные отлично подойти ребенку любого возраста, не раздражая его кожу. Все изделия выполнены из натуральных тканей, что позволяет каждому чувствовать себя уютно и комфортно. Катлен, как производитель детской одежды, занимается оптовыми продажами (крупный и мелкий опт) всех разновидностей товара в любом уголке Украины: Днепр, Киев, Львов, Запорожье, Харьков, Одесса и др.</p>
          </div>
          <div className={classes.Spole}>
            <p id={classes.pole1}>Ассортимент детской одежды оптом от производителя Катлен</p>
            <p id={classes.pole12}>На официальном сайте оптом от производителя детская одежда включает все интересующие виды детского трикотажа с доставкой и приятными ценами для девочек, для мальчиков и даже для новорожденных. Такие условия особенно важны для тех, кто предпочитает крупный и мелкий опт. Это качественная детская одежда оптом, которая будет удобной, комфортной и пропускать воздух в зависимости от сезона.</p>
          </div>
          <Link>Читать полностью</Link>
        </div>
      </div>
      <div className={classes.boxicon}>
        <div className={classes.centericon}>
          <div>
            <img src={Photo.forma} alt="" />
            <p id={classes.highp1}>Качественный пошив</p>
            <p>Наши мастера следят за качеством пошива</p>
          </div>
          <div>
            <img src={Photo.tkan} alt="" />
            <p id={classes.highp1}>Качество на высоте</p>
            <p>Использование материала высшего качестваа</p>
          </div>
          <div>
            <img src={Photo.karta} alt="" />
            <p id={classes.highp1}>Удобная оплата</p>
            <p>Вы можете оплатить при получении или картой на сайте</p>
          </div>
          <div>
            <img src={Photo.koshel} alt="" />
            <p id={classes.highp1}>Низкие цены</p>
            <p>У нас самые приятные цены</p>
          </div>
        </div>
      </div>
    </section>
  );
}
