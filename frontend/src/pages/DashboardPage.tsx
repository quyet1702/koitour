import React, { useEffect, useMemo, useState } from 'react';
import { apiRequest, ApiError } from '../../shared/http';
import { clearAuthToken, isAuthenticated } from '../../shared/auth';

export interface DashboardInitialData {
  lastUpdated: string;
}

type Tour = {
  id: string;
  slug: string;
  status: string;
  title: string;
  summary: string | null;
  base_currency: string;
};

type ToursResponse = {
  data: {
    data: Tour[];
  };
};

type MeResponse = {
  data: {
    user: {
      id: string;
      email: string | null;
      phone: string | null;
    } | null;
  };
};

interface Props {
  initialData: DashboardInitialData;
}

export const DashboardPage: React.FC<Props> = ({ initialData }) => {
  const [me, setMe] = useState<MeResponse['data']['user'] | null>(null);
  const [tours, setTours] = useState<Tour[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const authed = isAuthenticated();

  const toursSectionDesc = isLoading ? 'Đang tải danh sách tour...' : 'Danh sách lấy từ hệ thống để bạn bắt đầu nhanh.';

  const filteredTours = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return tours;
    return tours.filter((t) => t.title.toLowerCase().includes(q) || (t.summary ?? '').toLowerCase().includes(q));
  }, [search, tours]);

  useEffect(() => {
    if (!authed) window.location.assign('/login');
  }, [authed]);

  useEffect(() => {
    if (!authed) return;

    let cancelled = false;
    setIsLoading(true);
    setError(null);

    Promise.all([
      apiRequest<MeResponse>('/api/v1/auth/me', { method: 'GET' }),
      apiRequest<ToursResponse>('/api/v1/tours?per_page=8', { method: 'GET', auth: false }),
    ])
      .then(([meRes, toursRes]) => {
        if (cancelled) return;
        setMe(meRes.data.user);
        setTours(toursRes.data.data);
      })
      .catch((err) => {
        if (cancelled) return;
        const apiErr = err as ApiError;
        if (apiErr?.status === 401) {
          clearAuthToken();
          window.location.assign('/login');
          return;
        }
        setError(apiErr?.message || 'Không thể tải dữ liệu. Vui lòng thử lại.');
      })
      .finally(() => {
        if (cancelled) return;
        setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [authed]);

  const handleLogout = async () => {
    setError(null);
    try {
      await apiRequest('/api/v1/auth/logout', { method: 'POST' });
    } catch {
    } finally {
      clearAuthToken();
      window.location.assign('/login');
    }
  };

  if (!authed) return null;

  const identity = me?.email || me?.phone || 'Khách hàng';

  return (
    <section className="afterLogin__viewport">
      <div className="afterLogin__mesh" aria-hidden="true" />

      <div className="afterLogin__shell">
        <header className="afterLogin__header">
          <div className="afterLogin__brand" aria-label="KoiTour">
            <div className="afterLogin__mark" aria-hidden="true">
              <div className="afterLogin__k">K</div>
            </div>
            <div className="afterLogin__brandText">
              <p className="afterLogin__brandName">KoiTour</p>
              <p className="afterLogin__brandHint">Khám phá · Đặt tour · Theo dõi hành trình</p>
            </div>
          </div>

          <div className="afterLogin__actions" aria-label="Tài khoản">
            <div className="afterLogin__identity" title={identity}>
              <span className="afterLogin__identityDot" aria-hidden="true" />
              <span className="afterLogin__identityText">{identity}</span>
            </div>
            <button className="afterLogin__logout" type="button" onClick={handleLogout}>
              Đăng xuất
            </button>
          </div>
        </header>

        <main className="afterLogin__main">
          <section className="afterLogin__hero" aria-label="Chào mừng">
            <div className="afterLogin__heroCopy">
              <p className="afterLogin__eyebrow">Chào mừng quay lại</p>
              <h1 className="afterLogin__headline">
                Hành trình đẹp bắt đầu từ một lựa chọn đúng.
              </h1>
              <p className="afterLogin__lead">
                Tìm tour phù hợp theo lịch khởi hành, ngân sách và phong cách trải nghiệm. KoiTour gợi ý nhanh, rõ, và an tâm.
              </p>

              <div className="afterLogin__search" role="search">
                <label className="visually-hidden" htmlFor="tour-search">
                  Tìm tour
                </label>
                <input
                  id="tour-search"
                  className="afterLogin__searchInput"
                  placeholder="Tìm theo tên tour hoặc mô tả..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <div className="afterLogin__searchHint">
                  Cập nhật: {new Date(initialData.lastUpdated).toLocaleString('vi-VN')}
                </div>
              </div>
            </div>

            <div className="afterLogin__heroCard" aria-label="Gợi ý nhanh">
              <div className="afterLogin__heroCardTop">
                <p className="afterLogin__heroCardTitle">Gợi ý nhanh</p>
                <p className="afterLogin__heroCardSub">Chọn phong cách phù hợp với bạn</p>
              </div>
              <div className="afterLogin__chips" role="list">
                <button className="afterLogin__chip" type="button" onClick={() => setSearch('biển')}>Biển & nghỉ dưỡng</button>
                <button className="afterLogin__chip" type="button" onClick={() => setSearch('đà lạt')}>Đà Lạt</button>
                <button className="afterLogin__chip" type="button" onClick={() => setSearch('phú quốc')}>Phú Quốc</button>
                <button className="afterLogin__chip" type="button" onClick={() => setSearch('văn hoá')}>Văn hoá</button>
              </div>
              <div className="afterLogin__heroCardFoot">
                <span className="afterLogin__badge">Bảo mật</span>
                <span className="afterLogin__badge">Thanh toán linh hoạt</span>
                <span className="afterLogin__badge">Hỗ trợ nhanh</span>
              </div>
            </div>
          </section>

          <section className="afterLogin__section" aria-label="Tour gợi ý">
            <div className="afterLogin__sectionHead">
              <h2 className="afterLogin__sectionTitle">Tour gợi ý cho bạn</h2>
              <p className="afterLogin__sectionDesc">{toursSectionDesc}</p>
            </div>

            {error && (
              <div className="afterLogin__alert" role="alert" aria-live="polite">
                {error}
              </div>
            )}
            <div className="afterLogin__grid">
              {filteredTours.slice(0, 8).map((tour) => (
                <article key={tour.id} className="afterLogin__card" aria-label={tour.title}>
                  <div className="afterLogin__cardTop">
                    <div className="afterLogin__pill">{tour.status}</div>
                    <div className="afterLogin__currency">{tour.base_currency}</div>
                  </div>
                  <h3 className="afterLogin__cardTitle">{tour.title}</h3>
                  <p className="afterLogin__cardText">
                    {tour.summary || 'Lịch trình được thiết kế chỉn chu, cân bằng trải nghiệm và thời gian nghỉ ngơi.'}
                  </p>
                  <div className="afterLogin__cardFoot">
                    <span className="afterLogin__slug">{tour.slug}</span>
                    <button className="afterLogin__cardBtn" type="button" onClick={() => setSearch(tour.title)}>
                      Xem gợi ý
                    </button>
                  </div>
                </article>
              ))}
              {filteredTours.length === 0 && (
                <div className="afterLogin__empty" role="status" aria-live="polite">
                  {isLoading ? 'Đang tải...' : 'Không tìm thấy tour phù hợp. Thử từ khóa khác nhé.'}
                </div>
              )}
            </div>
          </section>

          <section className="afterLogin__section" aria-label="Hỗ trợ">
            <div className="afterLogin__support">
              <div className="afterLogin__supportCopy">
                <h2 className="afterLogin__sectionTitle">Cần hỗ trợ chọn tour?</h2>
                <p className="afterLogin__sectionDesc">
                  Đội ngũ KoiTour sẵn sàng gợi ý lịch trình phù hợp ngân sách và thời gian của bạn.
                </p>
              </div>
              <div className="afterLogin__supportActions">
                <a className="afterLogin__supportBtn" href="/index">Khám phá thêm</a>
                <a className="afterLogin__supportGhost" href="/forgot-password">Trợ giúp tài khoản</a>
              </div>
            </div>
          </section>
        </main>

        <footer className="afterLogin__footer" aria-label="Chân trang">
          <div className="afterLogin__footerInner">
            <span>© KoiTour</span>
            <span className="afterLogin__footerDot" aria-hidden="true">·</span>
            <span>Trải nghiệm tinh gọn, bảo mật, thân thiện</span>
          </div>
        </footer>
      </div>
    </section>
  );
};
