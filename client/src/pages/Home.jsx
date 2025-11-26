import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="home-page">
            {/* Hero Section */}
            <div className="bg-light py-5 mb-5 text-center hero-section" style={{ background: 'linear-gradient(135deg, #e0f7fa 0%, #e8f5e9 100%)' }}>
                <Container className="py-5">
                    <h1 className="display-3 fw-bold mb-3 text-dark">Smart Waste Management</h1>
                    <p className="lead text-muted mb-4 fs-4">
                        Efficient tracking, disposal, and recycling for a cleaner future.
                    </p>
                    <div className="d-flex justify-content-center gap-3">
                        <Button as={Link} to="/dashboard" variant="success" size="lg" className="rounded-pill px-5 shadow">
                            Get Started
                        </Button>
                        <Button as={Link} to="/marketplace" variant="outline-success" size="lg" className="rounded-pill px-5 shadow-sm">
                            View Marketplace
                        </Button>
                    </div>
                </Container>
            </div>

            {/* Features Section */}
            <Container className="mb-5">
                <Row className="g-4">
                    <Col md={4}>
                        <Card className="h-100 border-0 shadow-sm hover-card">
                            <Card.Body className="text-center p-4">
                                <div className="display-4 text-success mb-3">♻️</div>
                                <Card.Title className="fw-bold h4">Waste Tracking</Card.Title>
                                <Card.Text className="text-muted">
                                    Monitor waste generation from every household and municipality in real-time.
                                </Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={4}>
                        <Card className="h-100 border-0 shadow-sm hover-card">
                            <Card.Body className="text-center p-4">
                                <div className="display-4 text-success mb-3">🛒</div>
                                <Card.Title className="fw-bold h4">Marketplace</Card.Title>
                                <Card.Text className="text-muted">
                                    Connect with recycling factories to buy or sell recyclable waste materials.
                                </Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={4}>
                        <Card className="h-100 border-0 shadow-sm hover-card">
                            <Card.Body className="text-center p-4">
                                <div className="display-4 text-success mb-3">📢</div>
                                <Card.Title className="fw-bold h4">Grievance Portal</Card.Title>
                                <Card.Text className="text-muted">
                                    Report issues and submit suggestions to improve waste management in your locality.
                                </Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default Home;
