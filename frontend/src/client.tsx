import React from 'react';
import { hydrateRoot } from 'react-dom/client';
import { Layout } from './components/Layout';
import { ErrorBoundary } from './components/ErrorBoundary';

const initialData = window.__INITIAL_DATA__;
const pageName = window.__PAGE_NAME__;

const rootElement = document.getElementById('root');

const pageLoaders: Record<string, () => Promise<React.ComponentType<any>>> = {
  DashboardPage: async () => (await import('./pages/DashboardPage')).DashboardPage,
  LoginPage: async () => (await import('./pages/LoginPage')).LoginPage,
  RegisterPage: async () => (await import('./pages/RegisterPage')).RegisterPage,
  IndexPage: async () => (await import('./pages/IndexPage')).IndexPage,
  ForgotPasswordPage: async () => (await import('./pages/ForgotPasswordPage')).ForgotPasswordPage,
  ResetPasswordPage: async () => (await import('./pages/ResetPasswordPage')).ResetPasswordPage,
};

async function bootstrap() {
  if (!rootElement) {
    console.error('Không tìm thấy element #root để hydrate.');
    return;
  }

  const loader = pageLoaders[pageName];
  if (!loader) {
    console.error(`Không tìm thấy component cho trang "${pageName}" để hydrate.`);
    return;
  }

  const PageComponent = await loader();
  hydrateRoot(
    rootElement,
    <ErrorBoundary>
      <Layout>
        <PageComponent initialData={initialData} />
      </Layout>
    </ErrorBoundary>
  );
}

bootstrap();
