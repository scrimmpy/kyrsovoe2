import React, { useState } from "react";
import classes from "./catalog.module.css";
import Card from '../Card/Card.jsx';
import { cardData } from '../Card/data.js';
import cardStyles from '../Card/Card.module.css'; 

export default function Catalog() {
  const [selectedCategories, setSelectedCategories] = useState(["Костюм"]);
  const [itemsPerPage, setItemsPerPage] = useState(12); 
  const [sortBy, setSortBy] = useState("price");
  const [showClothes, setShowClothes] = useState(true);
  const [showPrice, setShowPrice] = useState(false);
  const [showSize, setShowSize] = useState(false);
  const [showColor, setShowColor] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(cardData.length / itemsPerPage);


  // ---- ФУНКЦИИ-ОБРАБОТЧИКИ ----
  const handleCategoryChange = (category) => {
    setSelectedCategories((prevCategories) => {
      if (prevCategories.includes(category)) {
        return prevCategories.filter((cat) => cat !== category);
      } else {
        return [...prevCategories, category];
      }
    });
  };
  
  const handleItemsPerPageChange = (e) => {
    setItemsPerPage(Number(e.target.value));
    setCurrentPage(1); 
  };

  const FilterSection = ({ title, showState, toggleState, children }) => (
    <div className={classes.filterBlock}>
      <div
        className={classes.filterHeader}
        onClick={toggleState}
      >
        <span>{title}</span>
        <span className={classes.arrow}>{showState ? "▲" : "▼"}</span>
      </div>
      {showState && (
        <div className={classes.filterOptions}>
          {children}
        </div>
      )}
    </div>
  );
  
  const PaginationControls = () => {
    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

    return (
      <div className={classes.pagination}>
        <button 
          onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
          className={classes.pageButton}
        >
          &lt;
        </button>
        {pages.map(page => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`${classes.pageButton} ${page === currentPage ? classes.activePage : ''}`}
          >
            {page}
          </button>
        ))}
        <button 
          onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages}
          className={classes.pageButton}
        >
          &gt;
        </button>
      </div>
    );
  };

  return (
    <div className={classes.wrapper}> 
      <aside className={classes.sidebar}>
        <h2 className={classes.title}>Фильтр</h2>

        <FilterSection 
          title="Одежда" 
          showState={showClothes} 
          toggleState={() => setShowClothes(!showClothes)}
        >
        {"Костюм,Платье,Комплект".split(",").map((item) => {
            const isChecked = selectedCategories.includes(item);
            return (
            <label 
                className={`${classes.filterItem} ${isChecked ? classes.activeFilterText : ''}`} 
                key={item}
            >
                <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleCategoryChange(item)}
                />
                {item}
            </label>
            );
        })}
        </FilterSection>

        <FilterSection title="Цена" showState={showPrice} toggleState={() => setShowPrice(!showPrice)}>
          <label className={classes.filterItem}><input type="checkbox"/> Дешёвые</label>
          <label className={classes.filterItem}><input type="checkbox"/> Средние</label>
          <label className={classes.filterItem}><input type="checkbox"/> Дорогие</label>
        </FilterSection>
        
        <FilterSection title="Размер" showState={showSize} toggleState={() => setShowSize(!showSize)}>
          <label className={classes.filterItem}><input type="checkbox"/> S</label>
          <label className={classes.filterItem}><input type="checkbox"/> M</label>
          <label className={classes.filterItem}><input type="checkbox"/> L</label>
          <label className={classes.filterItem}><input type="checkbox"/> XL</label>
        </FilterSection>
        
        <FilterSection title="Цвет" showState={showColor} toggleState={() => setShowColor(!showColor)}>
          <label className={classes.filterItem}><input type="checkbox"/> Чёрный</label>
          <label className={classes.filterItem}><input type="checkbox"/> Белый</label>
          <label className={classes.filterItem}><input type="checkbox"/> Красный</label>
          <label className={classes.filterItem}><input type="checkbox"/> Синий</label>
        </FilterSection>
        
      </aside>
      
      <div className={classes.content}>
        
        <div className={classes.controls}>
          <div className={classes.totalItems}>
            Количество товара: <strong>{cardData.length}</strong>
          </div>

          <div className={classes.controlGroup}>
            <span>Товаров на странице</span>
            <select
              className={classes.select}
              value={itemsPerPage}
              onChange={handleItemsPerPageChange}
            >
              {[6, 12, 25, 50].map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))}
            </select>
          </div>

          <div className={classes.controlGroup}>
            <span>Сортировка</span>
            <select
              className={classes.select}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="price">По цене</option>
              <option value="rating">По рейтингу</option>
              <option value="name">По названию</option>
            </select>
          </div>
        </div>

        <div className={classes.productGrid}>
          {cardData
            .slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)
            .map((item) => (
              < Card 
                key={item.id} 
                item={item} 
                cardClassName={cardStyles['card-small']} 
              />
            ))
          }
        </div>
        <PaginationControls />
      <div className={classes.InfoPole}>
        <div className={classes.twopole}>
          <div className={classes.Fpole}>
            <p id={classes.pole1}>Детская одежда оптом</p>
            <p id={classes.pole11}>Детская одежда оптом от производителя официальный сайт Катлен – это только качественные вещи, которые предоставляет ведущая украинская фабрика, способные отлично подойти ребенку любого возраста, не раздражая его кожу. Все изделия выполнены из натуральных тканей, что позволяет каждому чувствовать себя уютно и комфортно. Катлен, как производитель детской одежды, занимается оптовыми продажами (крупный и мелкий опт) всех разновидностей товара в любом уголке Украины: Днепр, Киев, Львов, Запорожье, Харьков, Одесса и др.</p>
          </div>   
        </div>
      </div>    
      </div>
    </div>
  );
}