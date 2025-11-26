import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Badge, Alert } from 'react-bootstrap';
import api from '../utils/api';

const Grievance = () => {
    const [grievances, setGrievances] = useState([]);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: 'missed_collection'
    });
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchGrievances();
    }, []);

    const fetchGrievances = async () => {
        try {
            const res = await api.get('/grievance');
            setGrievances(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        try {
            await api.post('/grievance', formData);
            setMessage('Grievance submitted successfully');
            fetchGrievances();
            setFormData({ title: '', description: '', category: 'missed_collection' });
            setTimeout(() => setMessage(''), 3000);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <Container className="py-5">
            <Row>
                <Col md={4}>
                    <Card className="shadow-sm border-0 mb-4">
                        <Card.Body>
                            <h4 className="fw-bold mb-3">Submit Grievance</h4>
                            {message && <Alert variant="success">{message}</Alert>}
                            <Form onSubmit={onSubmit}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Category</Form.Label>
                                    <Form.Select name="category" value={formData.category} onChange={onChange}>
                                        <option value="missed_collection">Missed Collection</option>
                                        <option value="illegal_dumping">Illegal Dumping</option>
                                        <option value="suggestion">Suggestion</option>
                                        <option value="other">Other</option>
                                    </Form.Select>
                                </Form.Group>
                                <Form.Group className="mb-3">
                                    <Form.Label>Title</Form.Label>
                                    <Form.Control type="text" name="title" value={formData.title} onChange={onChange} required />
                                </Form.Group>
                                <Form.Group className="mb-3">
                                    <Form.Label>Description</Form.Label>
                                    <Form.Control as="textarea" rows={4} name="description" value={formData.description} onChange={onChange} required />
                                </Form.Group>
                                <Button variant="danger" type="submit" className="w-100">Submit Report</Button>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={8}>
                    <h4 className="fw-bold mb-3">Your History</h4>
                    {grievances.map(g => (
                        <Card key={g.id} className="shadow-sm border-0 mb-3">
                            <Card.Body>
                                <div className="d-flex justify-content-between">
                                    <h5 className="fw-bold">{g.title}</h5>
                                    <Badge bg={g.status === 'resolved' ? 'success' : 'warning'}>{g.status}</Badge>
                                </div>
                                <p className="text-muted small mb-2">{new Date(g.createdAt).toLocaleDateString()} • {g.category.replace('_', ' ')}</p>
                                <Card.Text>{g.description}</Card.Text>
                                {g.adminResponse && (
                                    <Alert variant="info" className="mt-3">
                                        <strong>Admin Response:</strong> {g.adminResponse}
                                    </Alert>
                                )}
                            </Card.Body>
                        </Card>
                    ))}
                    {grievances.length === 0 && <p className="text-muted">No grievances submitted yet.</p>}
                </Col>
            </Row>
        </Container>
    );
};

export default Grievance;
