import styles from './Card.module.css';
import StarIcon from '../photos/star.svg'; 
import { useNavigate } from 'react-router-dom'; 

const rating = [1, 2, 3, 4, 5];

export default function Card({ item, cardClassName }) { 
    const navigate = useNavigate();
    
    const isTopBadge = item.discount === 'ТОП';
    const actionClassName = isTopBadge
        ? `${styles.action} ${styles['action-top']}`
        : styles.action;
    const hasBadge = item.discount; 
    
    const cardClasses = `${styles.card} ${cardClassName || ''}`;
    const handleNavigation = () => {
        navigate(`/product/${item.slug}`);
    };

    return (
        <div className={cardClasses}> 
            
            {hasBadge && (
                <div className={actionClassName}>
                    {item.discount}
                </div>
            )}
            
            <div className={styles.card__block}>
                <img src={item.image} alt={item.title} />
                
                <div className={styles.stars}>
                    {rating.map((star) => (
                        <img 
                            key={star} 
                            src={StarIcon} 
                            alt={`Rating star ${star}`} 
                        />
                    ))}
                </div>
                
                <h3>{item.title}</h3>
                
                <div className={styles.span_block}>
                    <span>Рост (см)</span>
                    <p>{item.size}</p>
                </div>
                <div className={styles.span_block}>
                    <span>Ткань</span>
                    <p>{item.fabric}</p>
                </div>
                
                <div className={styles.sale}>
                    <h4>Цена</h4>
                    <h3>
                        {item.price}
                        {item.oldPrice && <span>{item.oldPrice}</span>}
                    </h3>
                </div>
                <button onClick={handleNavigation}>
                    Детальнее
                </button>
            </div>
        </div>
    );
}