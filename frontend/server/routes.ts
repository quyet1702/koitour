import { Express, Request, Response, NextFunction } from 'express';
import { renderSSR } from './render';
import { DashboardPage } from '../src/pages/DashboardPage';
import { IndexPage } from '../src/pages/IndexPage';
import { LoginPage } from '../src/pages/LoginPage';
import { RegisterPage } from '../src/pages/RegisterPage';
import { ForgotPasswordPage } from '../src/pages/ForgotPasswordPage';
import { ResetPasswordPage } from '../src/pages/ResetPasswordPage';

export function setupRoutes(app: Express) {
  // API Health Check
  app.get('/health', (req, res) => res.status(200).send('OK'));

  // Handler SSR cho trang Dashboard
  app.get('/dashboard', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const reqId = req.headers['x-request-id'];
      console.log(`[${reqId}] Xử lý SSR /dashboard`);

      const initialData = {
        lastUpdated: new Date().toISOString()
      };

      const html = await renderSSR(DashboardPage, 'DashboardPage', initialData, {
        title: 'KoiTour · Khám phá',
        css: ['/public/assets/css/after-login.css'],
        js: []
      });

      res.status(200).send(html);
    } catch (error) {
      next(error);
    }
  });
  app.get('/login', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const reqId = req.headers['x-request-id'];
      console.log(`[${reqId}] Xử lý SSR /login`);

      // Mock data rỗng cho trang Login
      const initialData = {};

      // Render LoginPage thay vì OrdersPage
      const html = await renderSSR(LoginPage, 'LoginPage', initialData, {
        title: 'Trang Đăng Nhập',
        css: ['/public/assets/css/login.css'],
        js: []
      });

      res.status(200).send(html);
    } catch (error) {
      next(error);
    }
  });
  app.get('/register', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const reqId = req.headers['x-request-id'];
      console.log(`[${reqId}] Xử lý SSR /register`);

      // Mock data rỗng cho trang Register
      const initialData = {};

      // Render RegisterPage thay vì OrdersPage
      const html = await renderSSR(RegisterPage, 'RegisterPage', initialData, {
        title: 'Trang Đăng Ký',
        css: ['/public/assets/css/register.css'],
        js: []
      });

      res.status(200).send(html);
    } catch (error) {
      next(error);
    }
  });

  app.get('/forgot-password', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const reqId = req.headers['x-request-id'];
      console.log(`[${reqId}] Xử lý SSR /forgot-password`);

      const initialData = {
        turnstileSiteKey: process.env.TURNSTILE_SITE_KEY ?? null,
      };

      const html = await renderSSR(ForgotPasswordPage, 'ForgotPasswordPage', initialData, {
        title: 'Quên mật khẩu - KoiTour',
        css: ['/public/assets/css/login.css'],
        js: ['https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'],
      });

      res.status(200).send(html);
    } catch (error) {
      next(error);
    }
  });

  app.get('/reset-password', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const reqId = req.headers['x-request-id'];
      console.log(`[${reqId}] Xử lý SSR /reset-password`);

      const initialData = {};

      const html = await renderSSR(ResetPasswordPage, 'ResetPasswordPage', initialData, {
        title: 'Đặt lại mật khẩu - KoiTour',
        css: ['/public/assets/css/login.css'],
        js: [],
      });

      res.status(200).send(html);
    } catch (error) {
      next(error);
    }
  });

  app.get('/index', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const reqId = req.headers['x-request-id'];
      console.log(`[${reqId}] Xử lý SSR /register`);

      // Mock data rỗng cho trang Register
      const initialData = {};

      // Render RegisterPage thay vì OrdersPage
      const html = await renderSSR(IndexPage, 'IndexPage', initialData, {
        title: 'Trang Chủ - KoiTour',
        css: ['/public/assets/css/index.css'],
        js: []
      });

      res.status(200).send(html);
    } catch (error) {
      next(error);
    }
  });

  // Handler 404 (Không match route nào)
  app.use('*', (req: Request, res: Response) => {
    res.status(404).send('<h1>404 - Không tìm thấy trang</h1>');
  });
}
