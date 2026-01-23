import React, { useState, useRef } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Badge } from 'react-bootstrap';
import Navigation from './components/nav';
function App() {

  const [name, setName] = useState('');
  
  const emailRef = useRef(null);
  
  // Kết quả
  const [result, setResult] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const nameValue = name;
    
    const emailValue = emailRef.current.value;
    
    setResult({
      name: nameValue,
      email: emailValue
    });
  };

  const handleReset = () => {
    setName('');
    emailRef.current.value = '';
    setResult(null);
  };

  return (
    <Container className="py-5">
      <Navigation />

      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card className="shadow-lg">
            <Card.Header className="bg-gradient bg-primary text-white">
              <h4 className="mb-0">📝 Form Đăng Ký</h4>
            </Card.Header>
            <Card.Body className="p-4">
              <Form onSubmit={handleSubmit}>
                {/* Controlled Input - Tên */}
                <Form.Group className="mb-4">
                  <Form.Label className="fw-bold">
                    Tên của bạn: <Badge bg="success">Controlled</Badge>
                  </Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Nhập tên..."
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="shadow-sm"
                  />
                  <Form.Text className="text-muted">
                    ⚡ Giá trị hiện tại: <strong className="text-success">{name || '(trống)'}</strong>
                  </Form.Text>
                  
                </Form.Group>

                {/* Uncontrolled Input - Email */}
                <Form.Group className="mb-4">
                  <Form.Label className="fw-bold">
                    Email: <Badge bg="info">Uncontrolled</Badge>
                  </Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Nhập email..."
                    ref={emailRef}
                    defaultValue=""
                    className="shadow-sm"
                  />
                  <Form.Text className="text-muted">
                    📌 Giá trị không hiển thị real-time (chỉ lấy khi submit)
                  </Form.Text>
                  
                </Form.Group>

                <div className="d-grid gap-2">
                  <Button 
                    variant="primary" 
                    type="submit" 
                    size="lg"
                    disabled={!name}
                  >
                    Gửi Form
                  </Button>
                  <Button 
                    variant="outline-secondary" 
                    onClick={handleReset}
                  >
                    Reset
                  </Button>
                </div>
              </Form>

              {result && (
                <Alert variant="success" className="mt-4 shadow-sm">
                  <Alert.Heading>✅ Kết quả:</Alert.Heading>
                  <hr />
                  <p className="mb-1">
                    <strong>Tên (Controlled):</strong> {result.name}
                  </p>
                  <p className="mb-0">
                    <strong>Email (Uncontrolled):</strong> {result.email}
                  </p>
                </Alert>
              )}
            </Card.Body>
          </Card>

        </Col>
      </Row>
    </Container>
  );
}

export default App;