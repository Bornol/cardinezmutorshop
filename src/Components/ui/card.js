import React from 'react';
import './card.css';

const Card = ({ image, title, price, category, discount }) => {
    return (
        <div className="motor-card">
            <div className="img-container">
                {/* Conditional rendering para sa Sale Tag */}
                {discount && <div className="sale-tag">{discount}</div>}
                
                <div className="cart-badge">ADD TO CART</div>
                
                <img 
                    src={image} 
                    alt={title} 
                    className="motor-part-image"
                    loading="eager" /* Pinapa-load agad ang image */
                />
            </div>
            
            <div className="card-details">
                <span className="cat-label">{category}</span>
                <h3 className="item-name">{title}</h3>
                <p className="item-price">₱{price}</p>
            </div>
        </div>
    );
};

export default Card;