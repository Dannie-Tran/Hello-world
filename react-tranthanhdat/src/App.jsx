import { useEffect, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import {
  CornerOrnament,
  DongSonDrumBackdrop,
  HeritageIcon,
  HoiAnLantern,
  LotusDivider,
} from './components/VietnameseMotifs'
import './App.css'

const VIETNAMESE_PROVERBS = [
  '“Tiên học lễ, hậu học văn.”',
  '“Uống nước nhớ nguồn, ăn quả nhớ kẻ trồng cây.”',
  '“Có công mài sắt, có ngày nên kim.”',
  '“Đi một ngày đàng, học một sàng khôn.”',
  '“Gần bùn mà chẳng hôi tanh mùi bùn.”',
  '“Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi cao.”',
]

const HERITAGE_ITEMS = [
  {
    id: 'drum',
    title: 'Trống Đồng Đông Sơn',
    short: 'Biểu tượng văn minh Lạc Việt hơn 2.500 năm lịch sử.',
    detail:
      'Mặt trống đồng khắc họa mặt trời tỏa sáng ở trung tâm cùng đàn chim Lạc và đời sống sinh hoạt của người Việt cổ, khẳng định cội nguồn văn hiến lâu đời.',
    verse: '“Con Lạc cháu Hồng — Nghìn năm văn hiến”',
  },
  {
    id: 'lotus',
    title: 'Hoa Sen Việt Nam',
    short: 'Quốc hoa biểu trưng cho sự thanh tao và ý chí kiên cường.',
    detail:
      'Vươn lên từ bùn đất nhưng vẫn giữ trọn hương thơm và sắc hồng tinh khiết, hoa sen gắn liền với kiến trúc, thi ca và tâm hồn thanh cao của dân tộc Việt.',
    verse: '“Trong đầm gì đẹp bằng sen…”',
  },
  {
    id: 'lantern',
    title: 'Đèn Lồng Hội An',
    short: 'Ánh sáng phố cổ di sản mang sắc ấm sum vầy.',
    detail:
      'Những chiếc đèn lồng khung tre bọc lụa thủ công lung linh bên dòng sông Hoài là biểu tượng của sự bình an, thịnh vượng và nét đẹp di sản miền Trung.',
    verse: '“Phố cổ đèn hoa rực rỡ đêm rằm”',
  },
  {
    id: 'nonla',
    title: 'Nón Lá & Áo Dài',
    short: 'Nét duyên dáng mộc mạc, thanh lịch đậm hồn Việt.',
    detail:
      'Tà áo dài thướt tha cùng chiếc nón lá chằm tay từ lá cọ non đã trở thành hình ảnh thân thương, tôn vinh vẻ đẹp dịu dàng và bản sắc văn hóa Việt Nam.',
    verse: '“Nón nghiêng che nắng, áo dài bay trong gió”',
  },
]

const PETALS = [
  { left: '8%', dur: '15s', delay: '0s', drift: '36px', lotus: false },
  { left: '22%', dur: '18s', delay: '-5s', drift: '-28px', lotus: true },
  { left: '37%', dur: '14s', delay: '-9s', drift: '44px', lotus: false },
  { left: '58%', dur: '17s', delay: '-3s', drift: '-34px', lotus: false },
  { left: '76%', dur: '16s', delay: '-11s', drift: '30px', lotus: true },
  { left: '90%', dur: '19s', delay: '-7s', drift: '-40px', lotus: false },
]

const ICONS_URL = `${import.meta.env.BASE_URL}icons.svg`

function App() {
  const [count, setCount] = useState(0)
  const [theme, setTheme] = useState('crimson')
  const [selectedHeritageId, setSelectedHeritageId] = useState(HERITAGE_ITEMS[0].id)

  const activeHeritage =
    HERITAGE_ITEMS.find((item) => item.id === selectedHeritageId) ?? HERITAGE_ITEMS[0]
  const currentProverb = VIETNAMESE_PROVERBS[count % VIETNAMESE_PROVERBS.length]

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'crimson' ? 'parchment' : 'crimson'))
  }

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return (
    <div className="vn-shell" data-theme={theme}>
      <div className="fretwork-bar" aria-hidden="true" />
      <CornerOrnament position="tl" />
      <CornerOrnament position="tr" />
      <CornerOrnament position="bl" />
      <CornerOrnament position="br" />

      {/* Cánh hoa mai & hoa sen rơi nhẹ trang trí */}
      <div className="petals-layer" aria-hidden="true">
        {PETALS.map((petal, index) => (
          <span
            key={index}
            className={petal.lotus ? 'petal lotus-petal' : 'petal'}
            style={{
              left: petal.left,
              '--dur': petal.dur,
              '--delay': petal.delay,
              '--drift': petal.drift,
            }}
          />
        ))}
      </div>

      {/* Thanh tiêu đề phụ & nút chuyển chế độ Sơn Mài / Giấy Dó */}
      <header className="vn-topbar">
        <span className="heritage-pill">
          ✦ Việt Nam Nghìn Năm Văn Hiến ✦
        </span>
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
        >
          <span className="theme-dot" aria-hidden="true" />
          {theme === 'crimson' ? 'Đổi sang Giấy Dó Hoa Sen' : 'Đổi sang Sơn Mài Đỏ Son'}
        </button>
      </header>

      {/* Khu vực Hero chính */}
      <section id="center">
        <div className="lantern-wrap left">
          <HoiAnLantern uid="left" />
        </div>
        <div className="lantern-wrap right">
          <HoiAnLantern uid="right" />
        </div>

        <div className="hero-medallion">
          <DongSonDrumBackdrop className="dong-son-backdrop" />
          <div className="medallion-ring">
            <div className="hero">
              <img src={heroImg} className="base" width="170" height="179" alt="" />
              <img src={reactLogo} className="framework" alt="React logo" />
              <img src={viteLogo} className="vite" alt="Vite logo" />
            </div>
          </div>
        </div>

        <div>
          <div className="title-lockup">
            <h1>TRẦN THANH ĐẠT</h1>
            <span className="traditional-seal" title="Ấn triện truyền thống Việt Nam">
              VIỆT
              <br />
              NAM
            </span>
          </div>
          <p className="hero-subtitle">
            Chỉnh sửa <code>src/App.jsx</code> và lưu lại để kiểm tra <code>HMR</code>
          </p>
        </div>

        <div className="counter-zone">
          <button
            type="button"
            className="counter"
            onClick={() => setCount((c) => c + 1)}
          >
            <span>Số lần nhấn (Count)</span>
            <span className="counter-badge">{count}</span>
          </button>

          <p className="proverb-ribbon" aria-live="polite">
            <span className="proverb-label">Ca dao • Tục ngữ</span>
            {currentProverb}
          </p>
        </div>
      </section>

      <LotusDivider />

      {/* Khu vực giới thiệu nét đẹp truyền thống Việt Nam */}
      <section id="heritage" aria-labelledby="heritage-heading">
        <div className="section-heading">
          <span className="section-kicker">Bản Sắc Dân Tộc</span>
          <h2 id="heritage-heading">Nét Đẹp Truyền Thống Việt Nam</h2>
          <p className="section-desc">
            Chọn từng biểu tượng văn hóa bên dưới để khám phá câu chuyện di sản
          </p>
        </div>

        <div className="heritage-grid">
          {HERITAGE_ITEMS.map((item) => {
            const isActive = item.id === activeHeritage.id
            return (
              <button
                key={item.id}
                type="button"
                className={isActive ? 'heritage-card active' : 'heritage-card'}
                aria-pressed={isActive}
                onClick={() => setSelectedHeritageId(item.id)}
              >
                <span className="heritage-icon-box">
                  <HeritageIcon type={item.id} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.short}</p>
              </button>
            )
          })}
        </div>

        <div className="heritage-spotlight" aria-live="polite">
          <div>
            <div className="spotlight-title">{activeHeritage.title}</div>
            <p className="spotlight-detail">{activeHeritage.detail}</p>
          </div>
          <span className="spotlight-verse">{activeHeritage.verse}</span>
        </div>
      </section>

      <LotusDivider />

      {/* Khu vực Tài liệu & Kết nối (giữ nguyên liên kết gốc của Vite + React) */}
      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href={`${ICONS_URL}#documentation-icon`}></use>
          </svg>
          <h2>Tài liệu (Documentation)</h2>
          <p>Giải đáp mọi thắc mắc về Vite &amp; React</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank" rel="noreferrer">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank" rel="noreferrer">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href={`${ICONS_URL}#social-icon`}></use>
          </svg>
          <h2>Kết nối (Connect with us)</h2>
          <p>Tham gia cộng đồng lập trình Vite</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank" rel="noreferrer">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href={`${ICONS_URL}#github-icon`}></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank" rel="noreferrer">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href={`${ICONS_URL}#discord-icon`}></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank" rel="noreferrer">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href={`${ICONS_URL}#x-icon`}></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank" rel="noreferrer">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href={`${ICONS_URL}#bluesky-icon`}></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <footer className="vn-footer">
        <p>
          <strong>TRẦN THANH ĐẠT</strong> • Ứng Dụng Web (React + Vite)
        </p>
        <p>Trang trí theo chủ đề Truyền Thống Việt Nam — Sơn Mài, Trống Đồng, Hoa Sen &amp; Đèn Lồng Hội An</p>
      </footer>

      <div className="fretwork-bar" aria-hidden="true" />
    </div>
  )
}

export default App
