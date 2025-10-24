import React from 'react';
import { Card, Button } from 'react-bootstrap';

const ProductCard = ({ name, price, onBuy }) => {
  const handleBuy = () => {
    if (onBuy) onBuy({ name, price });
    else alert(`Bought ${name} for ₹${price}`);
  };

  return (
    <Card style={{ width: '18rem', margin: '10px' , backgroundColor: '#f8f9fa'}}>
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>Price: ₹{price}</Card.Text>
        <Button variant="primary" onClick={handleBuy}>Buy Now</Button>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;
