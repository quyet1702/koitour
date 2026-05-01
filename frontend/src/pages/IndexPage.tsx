import React, { useState } from 'react';

// Định nghĩa InitialData riêng cho trang Login
export interface IndexInitialData {
  lastUpdated: string;
}

interface Props {
  initialData: IndexInitialData;
}

export const IndexPage: React.FC<Props> & { pageTitle?: string } = ({ initialData }) => {
  const [data, setData] = useState<IndexInitialData>(initialData);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Hàm refresh data ở Client
  const handleRefresh = () => {
    setIsRefreshing(true);
  };

  return (
    <section className="home__viewport">
        <div className="container-fluid home__container">
          <div className="home__panel">
            <div className="home__panelInner">
              <div className="home__topRow">
                <div className="home__brand" aria-label="KoiTour">
                  <div className="home__mark" aria-hidden="true">
                    <div className="home__k">K</div>
                  </div>
                  <div className="home__brandText">
                    <h1 className="home__title">KoiTour</h1>
                    <p className="home__subtitle">
                      Nền tảng quản lý đặt tour, hợp đồng và lịch trình với trải nghiệm mượt mà và bảo mật.
                    </p>
                  </div>
                </div>

                <nav className="home__nav" aria-label="Điều hướng">
                  <a className="home__navLink" href="login" data-transition-link data-transition-nav-early-ms="500"
                    >Đăng nhập</a
                  >
                  <a className="home__navLink" href="register" data-transition-link>Đăng ký</a>
                </nav>
              </div>

              <div className="home__layout">
                <section className="home__hero" aria-label="Giới thiệu">
                  <p className="home__eyebrow">Chào mừng đến với KoiTour</p>
                  <h2 className="home__headline">Quản lý tour chuyên nghiệp, từ đặt chỗ đến hợp đồng</h2>
                  <p className="home__lead">
                    Theo dõi lịch trình, lưu trữ hợp đồng và quản lý đặt tour trong một giao diện tinh gọn, dễ dùng. Bắt
                    đầu ngay để tối ưu vận hành và chăm sóc khách hàng hiệu quả hơn.
                  </p>

                  <div className="home__ctaRow">
                    <a className="home__btnPrimary" href="login" data-transition-link data-transition-nav-early-ms="500"
                      >Bắt đầu</a
                    >
                    <a className="home__btnSecondary" href="register" data-transition-link>Tạo tài khoản</a>
                  </div>

                  <div className="home__stats" aria-label="Điểm nổi bật">
                    <div className="home__stat">
                      <p className="home__statNumber">Nhanh</p>
                      <p className="home__statLabel">Luồng thao tác tối ưu</p>
                    </div>
                    <div className="home__stat">
                      <p className="home__statNumber">Rõ</p>
                      <p className="home__statLabel">Thông tin tập trung</p>
                    </div>
                    <div className="home__stat">
                      <p className="home__statNumber">Mượt</p>
                      <p className="home__statLabel">Chuyển trang tinh tế</p>
                    </div>
                  </div>
                </section>

                <section className="home__side" aria-label="Bắt đầu nhanh">
                  <h3 className="home__sideTitle">Bắt đầu nhanh</h3>
                  <ul className="home__sideList">
                    <li className="home__sideItem">
                      <span className="home__dot" aria-hidden="true"></span>
                      <span>Đăng nhập để quản lý đặt tour, theo dõi trạng thái và thông báo.</span>
                    </li>
                    <li className="home__sideItem">
                      <span className="home__dot" aria-hidden="true"></span>
                      <span>Tạo tài khoản để lưu hồ sơ, lịch sử đặt chỗ và thông tin liên hệ.</span>
                    </li>
                    <li className="home__sideItem">
                      <span className="home__dot" aria-hidden="true"></span>
                      <span>Khôi phục truy cập nếu bạn quên mật khẩu hoặc cần đặt lại nhanh.</span>
                    </li>
                  </ul>

                  <div className="home__support" aria-label="Liên kết hỗ trợ">
                    <a className="home__supportLink" href="forgot-password" data-transition-link>Quên mật khẩu?</a>
                    <span className="home__footerText" aria-hidden="true">·</span>
                    <a className="home__supportLink" href="transition-demo" data-transition-link>Xem hiệu ứng</a>
                  </div>
                </section>
              </div>

              <footer className="home__footer" aria-label="Chân trang">
                <p className="home__footerText">© KoiTour</p>
                <div className="home__footerLinks">
                  <a className="home__footerLink" href="login" data-transition-link>Đăng nhập</a>
                  <a className="home__footerLink" href="register" data-transition-link>Đăng ký</a>
                  <a className="home__footerLink" href="forgot-password" data-transition-link>Quên mật khẩu</a>
                </div>
              </footer>
            </div>
          </div>
        </div>
      </section>
  );
};
IndexPage.pageTitle = 'Đăng nhập';
