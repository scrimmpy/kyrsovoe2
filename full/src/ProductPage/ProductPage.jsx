import React, { useState } from 'react'; // <--- Добавил useState
import { useParams, useNavigate } from 'react-router-dom'; 
import { cardData } from '../Card/data.js'; 
import classes from './ProductPage.module.css';
import { Photo } from '../photos/photo.js';
import {Link} from 'react-router-dom';

export default function ProductPage() {
    const { slug } = useParams();
    const navigate = useNavigate();
    const product = cardData.find(item => item.slug === slug);
    const [count, setCount] = useState(4); 
    
    const increment = () => {
        setCount(prev => prev + 1);
    };

    const decrement = () => {
        if (count > 1) setCount(prev => prev - 1); // Добавил проверку, чтобы не уйти в минус
    };

    if (!product) {
        return (
            <div className={classes.wrapper} style={{textAlign: 'center', padding: '100px'}}>
                <h2>Ошибка 404: Товар "{slug}" не найден.</h2>
                <button onClick={() => navigate('/Catalog')} className={classes.returnButton}>
                    Вернуться в каталог
                </button>
            </div>
        );
    }
    
    const inStock = true; 
    
    return (
        <div className={classes.wrapper}>
            <section className={classes.productSection}>
                <div className={classes.imageGallery}>
                    <img 
                        src={product.image} 
                        alt={product.title} 
                        className={classes.mainImage}
                    />
                    {/* Миниатюры можно скрыть или оставить как есть */}
                    
                    <div className={classes.thumbnails}>
                        <img src={product.image} alt="Thumb" className={classes.thumbnailItem} />
                        <img src={product.image} alt="Thumb" className={classes.thumbnailItem} />
                    </div>
                </div>

                <div className={classes.infoBlock}>
                    <h1>{product.title}</h1>
                    <div className={classes.infoDetails}>
                        <p><span>Артикул:</span> <span>{product.model || 'Не указан'}</span></p>
                        <p><span>Рост (см):</span> <span>{product.size}</span></p>
                        <p><span>Ткань:</span> <span>{product.fabric}</span></p>
                        <p>
                            <span>Наличие:</span> 
                            <span className={inStock ? classes.inStock : ''}>
                                {inStock ? 'В наличии' : 'Нет в наличии'}
                            </span>
                        </p>
                        <div className={classes.priceBlock}>
                            <div className={classes.price}>{product.price}</div>
                            {product.oldPrice && <div className={classes.oldPrice}>{product.oldPrice}</div>}
                        </div>
                        <div>
                            <img src={Photo.vrema} alt="" />
                        </div>
                    </div>

                    <div className={classes.priceAndBuyBlock}>
                        <div className={classes.schet}>
                            <p style={{marginBottom: '10px'}}>Количество товара</p>
                        
                            <div className={classes.counterContainer}>
                                <button className={classes.counterButton} onClick={decrement}>−</button>
                                <div className={classes.counterValue}>{count}</div>
                                <button className={classes.counterButton} onClick={increment}>+</button>
                            </div>
      
                            <button className={classes.buyButton}>
                                Добавить в корзину
                            </button>
                        </div>
                        <div className={classes.minprice}>
                            <p>Минимальное количество для заказа: 4</p>
                        </div>
                    </div>
                </div>
            </section>
                <div className={classes.InfoPole}>
                    <div className={classes.twopole}>
                    <div className={classes.Fpole}>
                        <p id={classes.pole1}>Детская одежда оптом</p>
                        <p id={classes.pole11}>Детская одежда оптом от производителя официальный сайт Катлен – это только качественные вещи, которые предоставляет ведущая украинская фабрика, способные отлично подойти ребенку любого возраста, не раздражая его кожу. Все изделия выполнены из натуральных тканей, что позволяет каждому чувствовать себя уютно и комфортно. Катлен, как производитель детской одежды, занимается оптовыми продажами (крупный и мелкий опт) всех разновидностей товара в любом уголке Украины: Днепр, Киев, Львов, Запорожье, Харьков, Одесса и др.</p>
                    </div>
                    <Link>Читать полностью</Link>
                    </div>
                </div>
                <div className={classes.sostavprem}>
                    <div className={classes.doublepp}>
                        <div className={classes.sostav}>
                            <p id={classes.megabukvi}>Состав и уход</p>
                            <p>Внешняя сторона: 77% хлопок, 23% металлизированное волокно</p>
                            <p>Деликатная машинная стирка при макс.темп 30°c</p>
                            <p>Не использовать отбеливатели</p>
                            <p>Не сушить в барабанной сушилке</p>
                            <p>Гладить при макс. темп. 110° c - bбез пара</p>
                            <p>Химическая чистка запрещена</p>
                        </div>
                        <div className={classes.prem}>
                            <p id={classes.megabukvi}>Преимущества</p>
                            <p>Внешняя сторона:  77% хлопок, 23% металлизированное волокно</p>
                            <p>Деликатная машинная стирка при макс. темп. 30° c</p>
                            <p>Не использовать отбеливатели</p>
                            <p>Не сушить в барабанной сушилке</p>
                            <p>Гладить при макс. темп. 110° c - bбез пара</p>
                            <p>Химическая чистка запрещена</p>
                        </div>
                    </div>
                </div>
                <div className={classes.opisaniebox}>
                    <div className={classes.opisanie}>
                        <p>Описание</p>
                    </div>
                </div>
                <div className={classes.opisaniebox}>
                    <div className={classes.opisanie}>
                        <p>Комментарии</p>
                    </div>
                </div>
                <div className={classes.centerbutt}>
                    <div className={classes.Fboxbutt}>
                        <button>Все новинки</button>
                    </div>
                </div>
        </div>
    );
}