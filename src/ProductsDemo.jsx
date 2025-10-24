import React from 'react';
import ProductCard from './ProductCard';
import { Container, Row, Col } from 'react-bootstrap';

const products = [
  { id: 1, name: 'Wireless Headphones', price: 2499 },
  { id: 2, name: 'Smart Watch', price: 4999 },
  { id: 3, name: 'Bluetooth Speaker', price: 1999 },
];

const ProductsDemo = () => {
  const handleBuy = (product) => {
    //example action: simple confirmation
    alert(`Thank you for buying ${product.name} for ₹${product.price}`);
  };

  return (
    <Container style={{ marginTop: 24, display: 'flex', justifyContent: 'center' }}>
      <div style={{ width: '100%', maxWidth: 1000, background: '#f8f9fa', padding: 20, borderRadius: 10, boxShadow: '0 6px 18px rgba(23, 42, 69, 0.06)' }}>
        <h3 style={{ textAlign: 'center', marginBottom: 12 , fontFamily:'sans-serif', fontWeight:'bolder' , color:'green' }}>Shoppee</h3>
        <p style={{ textAlign: 'center', marginTop: 0, color: '#6c757d' }}>Choose from our featured items</p>
        <Row className="g-4" style={{ marginTop: 8, justifyContent: 'center' }}>
          {products.map(p => (
            <Col key={p.id} xs={12} sm={6} md={4}>
              <ProductCard name={p.name} price={p.price} onBuy={handleBuy} />
            </Col>
          ))}
        </Row>
      </div>
    </Container>
  );
};

export default ProductsDemo;
