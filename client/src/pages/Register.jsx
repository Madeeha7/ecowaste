import React, { useState } from 'react';
import { Container, Form, Button, Card, Alert } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';
import api from '../utils/api';

const Register = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        role: 'citizen',
        address: '',
        municipality: ''
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const { username, email, password, role, address, municipality } = formData;

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        try {
            const res = await api.post('/auth/register', formData);
            localStorage.setItem('token', res.data.token);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.msg || 'Registration failed');
        }
    };

    return (
        <Container className="d-flex justify-content-center align-items-center py-5">
            <Card className="p-4 shadow-lg" style={{ width: '500px', borderRadius: '15px' }}>
                <Card.Body>
                    <h2 className="text-center mb-4 fw-bold text-success">Create Account</h2>
                    {error && <Alert variant="danger">{error}</Alert>}
                    <Form onSubmit={onSubmit}>
                        <Form.Group className="mb-3">
                            <Form.Label>Username</Form.Label>
                            <Form.Control
                                type="text"
                                name="username"
                                value={username}
                                onChange={onChange}
                                required
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Email Address</Form.Label>
                            <Form.Control
                                type="email"
                                name="email"
                                value={email}
                                onChange={onChange}
                                required
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Password</Form.Label>
                            <Form.Control
                                type="password"
                                name="password"
                                value={password}
                                onChange={onChange}
                                required
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Role</Form.Label>
                            <Form.Select name="role" value={role} onChange={onChange}>
                                <option value="citizen">Citizen</option>
                                <option value="manager">Manager</option>
                            </Form.Select>
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Address</Form.Label>
                            <Form.Control
                                type="text"
                                name="address"
                                value={address}
                                onChange={onChange}
                            />
                        </Form.Group>

                        <Form.Group className="mb-4">
                            <Form.Label>Municipality</Form.Label>
                            <Form.Control
                                type="text"
                                name="municipality"
                                value={municipality}
                                onChange={onChange}
                            />
                        </Form.Group>

                        <Button variant="success" type="submit" className="w-100 rounded-pill mb-3">
                            Register
                        </Button>
                    </Form>
                    <div className="text-center mt-3">
                        <small className="text-muted">
                            Already have an account? <Link to="/login" className="text-success fw-bold">Login</Link>
                        </small>
                    </div>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default Register;
