import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Badge, Modal, Form } from 'react-bootstrap';
import api from '../utils/api';

const Marketplace = () => {
    const [posts, setPosts] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        wasteType: '',
        quantity: '',
        price: '',
        type: 'offer'
    });

    useEffect(() => {
        fetchPosts();
    }, []);

    const fetchPosts = async () => {
        try {
            const res = await api.get('/marketplace');
            setPosts(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        try {
            await api.post('/marketplace', formData);
            setShowModal(false);
            fetchPosts();
            setFormData({ title: '', description: '', wasteType: '', quantity: '', price: '', type: 'offer' });
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <Container className="py-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold text-success">Marketplace</h2>
                    <p className="text-muted">Buy, sell, or donate recyclable materials.</p>
                </div>
                <Button variant="success" onClick={() => setShowModal(true)}>
                    + Create Post
                </Button>
            </div>

            <Row className="g-4">
                {posts.map(post => (
                    <Col md={4} key={post.id}>
                        <Card className="h-100 shadow-sm border-0">
                            <Card.Body>
                                <div className="d-flex justify-content-between mb-2">
                                    <Badge bg={post.type === 'offer' ? 'success' : 'primary'}>{post.type.toUpperCase()}</Badge>
                                    <small className="text-muted">{new Date(post.createdAt).toLocaleDateString()}</small>
                                </div>
                                <Card.Title>{post.title}</Card.Title>
                                <Card.Text className="text-muted small mb-3">
                                    By {post.User?.username} ({post.User?.municipality})
                                </Card.Text>
                                <Card.Text>{post.description}</Card.Text>
                                <div className="d-flex justify-content-between align-items-center mt-3 pt-3 border-top">
                                    <span className="fw-bold text-dark">{post.quantity}</span>
                                    <span className="fw-bold text-success">{post.price > 0 ? `$${post.price}` : 'Free'}</span>
                                </div>
                            </Card.Body>
                            <Card.Footer className="bg-white border-0 pb-3">
                                <Button variant="outline-success" className="w-100">Contact</Button>
                            </Card.Footer>
                        </Card>
                    </Col>
                ))}
            </Row>

            <Modal show={showModal} onHide={() => setShowModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Create Marketplace Post</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form onSubmit={onSubmit}>
                        <Form.Group className="mb-3">
                            <Form.Label>Type</Form.Label>
                            <Form.Select name="type" value={formData.type} onChange={onChange}>
                                <option value="offer">Offer (Sell/Give)</option>
                                <option value="request">Request (Buy/Need)</option>
                            </Form.Select>
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Title</Form.Label>
                            <Form.Control type="text" name="title" value={formData.title} onChange={onChange} required />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Description</Form.Label>
                            <Form.Control as="textarea" rows={3} name="description" value={formData.description} onChange={onChange} required />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Waste Type</Form.Label>
                            <Form.Control type="text" name="wasteType" value={formData.wasteType} onChange={onChange} required placeholder="e.g. Plastic Bottles" />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Quantity</Form.Label>
                            <Form.Control type="text" name="quantity" value={formData.quantity} onChange={onChange} required placeholder="e.g. 10kg" />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Price (0 for Free)</Form.Label>
                            <Form.Control type="number" name="price" value={formData.price} onChange={onChange} />
                        </Form.Group>
                        <Button variant="success" type="submit" className="w-100">Post</Button>
                    </Form>
                </Modal.Body>
            </Modal>
        </Container>
    );
};

export default Marketplace;
