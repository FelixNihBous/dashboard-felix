'use client'; // Mark as client component for Ant Design

import React from 'react';
import Link from 'next/link';
import { Layout, Menu, Typography, Button, Space } from 'antd';
import { HomeOutlined, DashboardOutlined } from '@ant-design/icons';

const { Header, Content, Footer } = Layout;
const { Title, Text } = Typography;

export default function HomePage() {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ display: 'flex', alignItems: 'center', background: '#001529' }}>
        <div className="demo-logo" />
        <Menu
          theme="dark"
          mode="horizontal"
          defaultSelectedKeys={['1']}
          style={{ flex: 1, minWidth: 0 }}
        >z
          <Menu.Item key="1" icon={<HomeOutlined />}>
            <Link href="/">Home</Link>
          </Menu.Item>
          <Menu.Item key="2" icon={<DashboardOutlined />}>
            <Link href="/dashboard">Dashboard</Link>
          </Menu.Item>
        </Menu>
      </Header>
      <Content style={{ padding: '50px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ marginTop: 30 }}>
            <Link href="/dashboard" passHref>
              <Button type="primary" size="large">Go to Dashboard</Button>
            </Link>
          </div>
      </Content>
      <Footer style={{ textAlign: 'center' }}>
        Student Portal ©2025 Created by Felix
      </Footer>
    </Layout>
  );
}