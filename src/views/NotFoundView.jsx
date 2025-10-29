import React from 'react';
import { Result, Button, Card, Row, Col, Space, Typography } from 'antd';
import { HomeOutlined, ReloadOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import styles from '../assets/css/NotFoundView.module.css';

const { Title, Paragraph, Text } = Typography;

const NotFoundView = () => {
    const navigate = useNavigate();

    const actions = [
        <Button
            type="primary"
            key="home"
            icon={<HomeOutlined />}
            onClick={() => navigate('/')}
            size="large"
        >
            На главную
        </Button>,
        <Button
            key="back"
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate(-1)}
            size="large"
        >
            Назад
        </Button>,
        <Button
            key="reload"
            icon={<ReloadOutlined />}
            onClick={() => window.location.reload()}
            size="large"
        >
            Обновить
        </Button>,
    ];

    return (
        <div className={styles.container}>
            <Row justify="center" align="middle" className={styles.row}>
                <Col xs={24} sm={20} md={16} lg={12} xl={10}>
                    <Card
                        className={styles.card}
                        bordered={false}
                        bodyStyle={{ padding: '40px 24px' }}
                    >
                        <Result
                            status="404"
                            title={
                                <Title level={2} className={styles.title}>
                                    404
                                </Title>
                            }
                            subTitle={
                                <Space direction="vertical" size="middle">
                                    <Paragraph className={styles.subtitle}>
                                        Упс! Страница не найдена
                                    </Paragraph>
                                    <Text type="secondary" className={styles.description}>
                                        Возможно, страница была перемещена или удалена.
                                        Проверьте правильность URL или вернитесь на предыдущую страницу.
                                    </Text>
                                </Space>
                            }
                            extra={actions}
                            icon={
                                <div className={styles.icon}>
                                    <div className={styles.emoji}>😕</div>
                                </div>
                            }
                        />

                        <div className={styles.extra}>
                            <Row gutter={[16, 16]} justify="center">
                                <Col xs={24} sm={12}>
                                    <Card
                                        size="small"
                                        className={styles.helpCard}
                                        title="Что можно сделать?"
                                    >
                                        <Space direction="vertical">
                                            <Text>• Проверить адресную строку</Text>
                                            <Text>• Перейти на главную страницу</Text>
                                            <Text>• Воспользоваться поиском</Text>
                                            <Text>• Сообщить об ошибке</Text>
                                        </Space>
                                    </Card>
                                </Col>
                                <Col xs={24} sm={12}>
                                    <Card
                                        size="small"
                                        className={styles.contactCard}
                                        title="Нужна помощь?"
                                    >
                                        <Space direction="vertical">
                                            <Text>📞 +7 (999) 123-45-67</Text>
                                            <Text>✉️ support@example.com</Text>
                                            <Text>🕒 Круглосуточная поддержка</Text>
                                        </Space>
                                    </Card>
                                </Col>
                            </Row>
                        </div>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default NotFoundView;