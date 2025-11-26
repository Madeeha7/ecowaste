import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Modal, Form, Badge } from 'react-bootstrap';
import api from '../utils/api';

const Dashboard = () => {
    const [logs, setLogs] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        wasteType: 'biodegradable',
        weightInKg: '',
        disposalMethod: ''
    });

    useEffect(() => {
        fetchLogs();
    }, []);

    const fetchLogs = async () => {
        try {
            const res = await api.get('/waste');
            setLogs(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        try {
            await api.post('/waste', formData);
            setShowModal(false);
            fetchLogs();
            setFormData({ wasteType: 'biodegradable', weightInKg: '', disposalMethod: '' });
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <Container className="py-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold text-success">Waste Tracking Dashboard</h2>
                <Button variant="success" onClick={() => setShowModal(true)}>
                    + Log Waste
                </Button>
            </div>

            <Row className="mb-4">
                <Col md={4}>
                    <Card className="text-center shadow-sm border-0 bg-light">
                        <Card.Body>
                            <h3>{logs.length}</h3>
                            <p className="text-muted">Total Logs</p>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card className="text-center shadow-sm border-0 bg-light">
                        <Card.Body>
                            <h3>{logs.reduce((acc, log) => acc + log.weightInKg, 0).toFixed(1)} kg</h3>
                            <p className="text-muted">Total Weight</p>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card className="text-center shadow-sm border-0 bg-light">
                        <Card.Body>
                            <h3>{new Set(logs.map(l => l.wasteType)).size}</h3>
                            <p className="text-muted">Waste Types</p>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Card className="shadow-sm border-0">
                <Card.Body>
                    <Table hover responsive>
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Type</th>
                                <th>Weight (kg)</th>
                                <th>Disposal Method</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {logs.map(log => (
                                <tr key={log.id}>
                                    <td>{new Date(log.collectionDate).toLocaleDateString()}</td>
                                    <td><Badge bg={log.wasteType === 'biodegradable' ? 'success' : 'warning'}>{log.wasteType}</Badge></td>
                                    <td>{log.weightInKg}</td>
                                    <td>{log.disposalMethod || '-'}</td>
                                    <td>{log.status}</td>
                                </tr>
                            ))}
                            {logs.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="text-center">No logs found. Start tracking your waste!</td>
                                </tr>
                            )}
                        </tbody>
                    </Table>
                </Card.Body>
            </Card>

            <Modal show={showModal} onHide={() => setShowModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Log Waste</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form onSubmit={onSubmit}>
                        <Form.Group className="mb-3">
                            <Form.Label>Waste Type</Form.Label>
                            <Form.Select name="wasteType" value={formData.wasteType} onChange={onChange}>
                                <option value="biodegradable">Biodegradable</option>
                                <option value="non-biodegradable">Non-Biodegradable</option>
                                <option value="hazardous">Hazardous</option>
                                <option value="recyclable">Recyclable</option>
                            </Form.Select>
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Weight (kg)</Form.Label>
                            <Form.Control type="number" step="0.1" name="weightInKg" value={formData.weightInKg} onChange={onChange} required />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Disposal Method</Form.Label>
                            <Form.Control type="text" name="disposalMethod" value={formData.disposalMethod} onChange={onChange} placeholder="e.g. Composting" />
                        </Form.Group>
                        <Button variant="success" type="submit" className="w-100">Submit</Button>
                    </Form>
                </Modal.Body>
            </Modal>
        </Container>
    );
};

export default Dashboard;
