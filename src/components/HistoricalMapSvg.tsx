import React, { useState } from 'react';
import type { MapId } from '../types/history';

interface MapPoint {
  id: string;
  x: number;
  y: number;
  label: string;
  detail: string;
  highlight?: boolean;
}

interface MapConfig {
  title: string;
  subtitle: string;
  scaleText: string;
  points: MapPoint[];
  renderGeography: () => React.ReactNode;
}

const MAPS: Record<MapId, MapConfig> = {
  'map-vn-dbp': {
    title: 'LƯỢC ĐỒ LÒNG CHẢO ĐIỆN BIÊN PHỦ (1954)',
    subtitle: 'Ba phân khu cứ điểm & hệ thống vây lấn của Quân đội Nhân dân Việt Nam',
    scaleText: 'Tỷ lệ lược đồ · 18 km × 8 km',
    points: [
      { id: 'himlam', x: 545, y: 120, label: 'Him Lam', detail: 'Cửa ngõ Đông Bắc — bị tiêu diệt mở màn ngày 13/3/1954 (Đợt 1).' },
      { id: 'doclap', x: 375, y: 92, label: 'Độc Lập', detail: 'Phân khu Bắc — cứ điểm án ngữ đường vào Mường Thanh, hạ ngày 15/3/1954.' },
      { id: 'a1', x: 475, y: 235, label: 'Đồi A1', detail: 'Điểm cao sống còn phía Đông — đêm 6/5/1954 khối bộc phá 960 kg tạo hiệu lệnh tổng công kích.' },
      { id: 'docat', x: 350, y: 245, label: 'Hầm Đờ Cát & Sân bay', detail: 'Phân khu Trung tâm — 17h30 ngày 7/5/1954 lá cờ Quyết chiến Quyết thắng tung bay.', highlight: true },
      { id: 'hongcum', x: 345, y: 365, label: 'Hồng Cúm', detail: 'Phân khu Nam — bị chia cắt hoàn toàn khỏi trung tâm Mường Thanh.' },
    ],
    renderGeography: () => (
      <>
        {/* Surrounding mountains contour */}
        <path
          d="M 40 40 C 180 20, 620 20, 760 55 L 770 400 C 620 430, 170 430, 35 390 Z"
          fill="#1b2638"
          stroke="#4b5a73"
          strokeWidth="1.5"
          strokeDasharray="6 4"
        />
        <ellipse cx="385" cy="235" rx="195" ry="155" fill="#233147" stroke="#806744" strokeWidth="1.5" />
        {/* Nam Rom River */}
        <path
          d="M 360 35 C 345 120, 385 180, 395 255 C 405 320, 370 375, 365 425"
          fill="none"
          stroke="#4f93b8"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        {/* Muong Thanh Airstrip */}
        <rect x="305" y="180" width="22" height="82" rx="2" fill="#3a475e" stroke="#c6a15b" strokeWidth="1" transform="rotate(-8 316 221)" />
        {/* Vietnamese encirclement trench arrows */}
        <path d="M 165 110 Q 250 155 315 190" fill="none" stroke="#d9534f" strokeWidth="2.5" strokeDasharray="5 3" markerEnd="url(#arrow-red)" />
        <path d="M 620 115 Q 560 150 510 215" fill="none" stroke="#d9534f" strokeWidth="2.5" strokeDasharray="5 3" markerEnd="url(#arrow-red)" />
        <path d="M 175 315 Q 255 280 322 252" fill="none" stroke="#d9534f" strokeWidth="2.5" strokeDasharray="5 3" markerEnd="url(#arrow-red)" />
        <path d="M 605 335 Q 525 290 488 250" fill="none" stroke="#d9534f" strokeWidth="2.5" strokeDasharray="5 3" markerEnd="url(#arrow-red)" />
        <text x="115" y="95" fill="#e8c887" fontSize="12" fontWeight="600">Dãy núi Tây Bắc (Trận địa pháo Việt Nam)</text>
        <text x="412" y="158" fill="#7ec4e6" fontSize="11" fontStyle="italic">Sông Nậm Rốm</text>
      </>
    ),
  },
  'map-eg-nile': {
    title: 'BẢN ĐỒ VĂN MINH SÔNG NILE (3100 – 30 TCN)',
    subtitle: 'Chiều chảy Nam → Bắc chia hai vùng Hạ Ai Cập (Bắc) và Thượng Ai Cập (Nam)',
    scaleText: 'Lược đồ lưu vực sông Nile',
    points: [
      { id: 'delta', x: 390, y: 98, label: 'Châu thổ Hạ Ai Cập', detail: 'Vùng hạ lưu phì nhiêu đổ ra Địa Trung Hải, nổi tiếng với cảng Alexandria và cây cói Papyrus.' },
      { id: 'giza', x: 382, y: 162, label: 'Giza & Memphis', detail: 'Kinh đô Cổ Vương quốc và Quần thể Kim tự tháp Khufu – Đại Tượng Nhân sư.', highlight: true },
      { id: 'thebes', x: 425, y: 295, label: 'Thebes & Thung lũng các vị Vua', detail: 'Trung tâm quyền lực Thượng Ai Cập thời Tân Vương quốc (đền Karnak, Luxor).' },
      { id: 'aswan', x: 405, y: 378, label: 'Aswan (Thác nước thứ nhất)', detail: 'Mỏ đá granite hồng xây dựng đền đài và ranh giới tự nhiên phía Nam Ai Cập cổ.' },
    ],
    renderGeography: () => (
      <>
        {/* Mediterranean Sea */}
        <path d="M 0 0 L 800 0 L 800 92 Q 560 112 395 85 Q 230 115 0 88 Z" fill="#1b4363" />
        <text x="325" y="42" fill="#9cd3f5" fontSize="13" letterSpacing="3">BIỂN ĐỊA TRUNG HẢI</text>
        {/* Red Sea */}
        <path d="M 555 155 L 655 395 L 745 430 L 635 160 Z" fill="#173a57" />
        <text x="635" y="295" fill="#89c2e6" fontSize="11" transform="rotate(64 635 295)">BIỂN ĐỎ</text>
        {/* Desert backdrop */}
        <path d="M 0 88 Q 230 115 395 85 Q 560 112 800 92 L 800 430 L 0 430 Z" fill="#2c2419" opacity="0.72" />
        {/* Fertile Nile Delta */}
        <path d="M 385 155 L 320 92 L 460 92 Z" fill="#295238" opacity="0.85" />
        {/* Nile River flowing South -> North */}
        <path d="M 405 420 C 408 360, 442 325, 425 280 C 412 245, 388 210, 385 155" fill="none" stroke="#4ba3d1" strokeWidth="6" />
        <path d="M 385 155 L 348 92 M 385 155 L 392 88 M 385 155 L 430 92" fill="none" stroke="#4ba3d1" strokeWidth="3" />
        {/* Flow direction arrow (South to North) */}
        <path d="M 340 340 L 340 215" stroke="#c6a15b" strokeWidth="2.5" markerEnd="url(#arrow-gold)" />
        <text x="160" y="280" fill="#e8c887" fontSize="12" fontWeight="600">Chiều nước chảy: Nam → Bắc</text>
        <text x="160" y="298" fill="#cbd5e1" fontSize="11">(Thượng nguồn ở Nam · Hạ lưu ở Bắc)</text>
      </>
    ),
  },
  'map-rm-mediterranean': {
    title: 'MARE NOSTRUM — ĐẾ CHẾ LA MÃ NĂM 117 SCN',
    subtitle: 'Phạm vi cực đại dưới thời Hoàng đế Trajan bao quanh biển Địa Trung Hải',
    scaleText: 'Diện tích ~5 triệu km²',
    points: [
      { id: 'rome', x: 375, y: 182, label: 'Thành Rome', detail: 'Trái tim đế chế với Colosseum, Forum Romanum và hơn 1 triệu cư dân.', highlight: true },
      { id: 'gaul', x: 245, y: 132, label: 'Gaul & Britannia', detail: 'Các tỉnh Tây Âu kết nối với Rome qua hệ thống đường lát đá dài hàng vạn km.' },
      { id: 'athens', x: 492, y: 222, label: 'Athens & Hy Lạp', detail: 'Trung tâm triết học và nghệ thuật được La Mã kế thừa sâu sắc.' },
      { id: 'alexandria', x: 565, y: 315, label: 'Alexandria (Ai Cập)', detail: 'Vựa ngũ cốc huyết mạch vận chuyển bằng tàu biển nuôi sống thành Rome.' },
      { id: 'carthage', x: 342, y: 282, label: 'Carthage (Bắc Phi)', detail: 'Đối thủ cũ sau Chiến tranh Punic, trở thành trung tâm thương mại trọng yếu.' },
    ],
    renderGeography: () => (
      <>
        <rect x="0" y="0" width="800" height="430" fill="#132a40" />
        {/* Roman Empire landmass highlight */}
        <path
          d="M 110 155 C 145 75, 290 65, 420 98 C 535 120, 675 155, 720 250 C 675 340, 560 365, 435 352 C 305 340, 165 340, 110 270 C 165 255, 225 225, 265 200 C 215 190, 155 188, 110 155 Z"
          fill="#4a2b2b"
          stroke="#c6a15b"
          strokeWidth="2"
          opacity="0.82"
        />
        {/* Inner Mediterranean Sea */}
        <path
          d="M 205 245 C 265 215, 340 200, 392 222 C 445 205, 515 218, 595 258 C 565 292, 470 302, 375 290 C 295 282, 235 275, 205 245 Z"
          fill="#1b4d70"
          stroke="#6eb1d6"
          strokeWidth="1.5"
        />
        <text x="332" y="258" fill="#bce3fa" fontSize="13" fontWeight="600" letterSpacing="2">MARE NOSTRUM</text>
        {/* Grain shipping lane */}
        <path d="M 555 308 Q 455 268 382 192" fill="none" stroke="#e5c173" strokeWidth="2.2" strokeDasharray="6 4" markerEnd="url(#arrow-gold)" />
        <text x="440" y="286" fill="#f0d492" fontSize="11">Tuyến tàu ngũ cốc (Annona)</text>
      </>
    ),
  },
  'map-cn-silkroad': {
    title: 'CON ĐƯỜNG TƠ LỤA Á – ÂU (TK II TCN – TK XIV)',
    subtitle: 'Hành lang giao thương từ Trường An (Tây An) đến Trung Á và Địa Trung Hải',
    scaleText: 'Chiều dài > 6.400 km',
    points: [
      { id: 'changan', x: 645, y: 210, label: 'Trường An (Tây An)', detail: 'Kinh đô nhà Tây Hán – Đường, điểm xuất phát của sứ giả Trương Khiên (138 TCN).', highlight: true },
      { id: 'dunhuang', x: 515, y: 175, label: 'Đôn Hoàng (Hành lang Hà Tây)', detail: 'Cửa ngõ sa mạc Taklamakan, nơi giao thoa rực rỡ giữa Phật giáo và nghệ thuật Á – Âu.' },
      { id: 'samarkand', x: 345, y: 185, label: 'Samarkand (Trung Á)', detail: 'Trạm trung chuyển phồn thịnh của thương nhân Sogdiana trao đổi lụa, giấy và gia vị.' },
      { id: 'baghdad', x: 205, y: 235, label: 'Ba Tư & Lưỡng Hà', detail: 'Cầu nối đưa kỹ thuật làm giấy và tri thức phương Đông sang thế giới Hồi giáo & Địa Trung Hải.' },
      { id: 'sea-route', x: 525, y: 345, label: 'Con đường Tơ lụa trên biển', detail: 'Tuyến hải trình qua Biển Đông, eo biển Malacca tới Ấn Độ Dương.' },
    ],
    renderGeography: () => (
      <>
        <rect x="0" y="0" width="800" height="430" fill="#182230" />
        {/* Eurasia contour */}
        <path d="M 45 95 L 745 85 L 765 295 C 660 325, 580 285, 505 305 C 405 335, 325 275, 225 295 L 55 270 Z" fill="#273142" stroke="#526078" strokeWidth="1.5" />
        {/* Ocean south */}
        <path d="M 45 270 L 225 295 C 325 275, 405 335, 505 305 C 580 285, 660 325, 765 295 L 765 420 L 45 420 Z" fill="#143550" opacity="0.85" />
        {/* Land Silk Road */}
        <path d="M 645 210 Q 580 182 515 175 Q 430 142 345 185 Q 275 212 205 235 L 95 210" fill="none" stroke="#d9a84e" strokeWidth="3.5" />
        <path d="M 515 175 Q 430 220 345 185" fill="none" stroke="#d9a84e" strokeWidth="2" strokeDasharray="5 4" />
        {/* Maritime Silk Road */}
        <path d="M 685 280 Q 615 355 525 345 Q 375 355 215 315" fill="none" stroke="#5ec2e6" strokeWidth="2.5" strokeDasharray="7 4" />
        <text x="390" y="132" fill="#e8c887" fontSize="11">Tuyến lục địa (Tơ lụa · Giấy · Phật giáo)</text>
        <text x="370" y="388" fill="#8fd6f2" fontSize="11">Tuyến hàng hải (Gốm sứ · Gia vị · La bàn)</text>
      </>
    ),
  },
  'map-eu-discovery': {
    title: 'KỶ NGUYÊN PHÁT KIẾN ĐỊA LÝ (1488 – 1522)',
    subtitle: 'Các tuyến hải trình vượt đại dương tìm đường mới tới châu Á và vòng quanh thế giới',
    scaleText: 'Lược đồ hàng hải toàn cầu',
    points: [
      { id: 'iberia', x: 355, y: 145, label: 'Bồ Đào Nha & Tây Ban Nha', detail: 'Khởi điểm các chuyến thám hiểm nhờ tàu Caravel, la bàn và thước Astrolabe.', highlight: true },
      { id: 'americas', x: 165, y: 215, label: 'Châu Mỹ (Columbus, 1492)', detail: 'Mở ra "Trao đổi Columbus" giữa Cựu Thế giới và Tân Thế giới.' },
      { id: 'cape', x: 428, y: 345, label: 'Mũi Hảo Vọng (1488)', detail: 'Bartolomeu Dias mở lối vòng cực Nam châu Phi tiến vào Ấn Độ Dương.' },
      { id: 'calicut', x: 585, y: 225, label: 'Calicut, Ấn Độ (Vasco da Gama, 1498)', detail: 'Kết nối trực tiếp tuyến biển châu Âu – trung tâm gia vị phương Đông.' },
      { id: 'magellan', x: 675, y: 275, label: 'Quần đảo Gia vị & Hành trình Magellan (1519–1522)', detail: 'Tàu Victoria hoàn tất chuyến đi đầu tiên vòng quanh Trái Đất.' },
    ],
    renderGeography: () => (
      <>
        <rect x="0" y="0" width="800" height="430" fill="#123047" />
        {/* Stylized continents */}
        <path d="M 95 110 L 210 120 L 225 225 L 185 360 L 140 345 L 135 235 L 85 180 Z" fill="#2c3a4c" stroke="#5b6e87" />
        <path d="M 330 95 L 485 92 L 690 125 L 675 235 L 575 245 L 510 185 L 340 168 Z" fill="#2c3a4c" stroke="#5b6e87" />
        <path d="M 355 180 L 465 185 L 480 285 L 428 352 L 385 330 L 348 240 Z" fill="#2c3a4c" stroke="#5b6e87" />
        {/* Routes */}
        {/* Columbus 1492 */}
        <path d="M 348 150 Q 255 172 175 210" fill="none" stroke="#e8b85b" strokeWidth="2.8" markerEnd="url(#arrow-gold)" />
        {/* Vasco da Gama 1498 */}
        <path d="M 355 152 Q 318 265 428 345 Q 525 320 582 232" fill="none" stroke="#52d1a0" strokeWidth="2.8" strokeDasharray="6 3" />
        {/* Magellan 1519-1522 */}
        <path d="M 352 156 Q 235 290 180 375 L 25 355" fill="none" stroke="#f07167" strokeWidth="2.2" strokeDasharray="4 4" />
        <path d="M 785 268 L 675 275 Q 555 340 432 352" fill="none" stroke="#f07167" strokeWidth="2.2" strokeDasharray="4 4" />
        <text x="200" y="156" fill="#f3cf80" fontSize="11">Columbus (1492)</text>
        <text x="462" y="334" fill="#7be8bd" fontSize="11">Vasco da Gama (1498)</text>
        <text x="580" y="328" fill="#f79c94" fontSize="11">Magellan – Elcano (1519–1522)</text>
      </>
    ),
  },
};

export function HistoricalMapSvg({ mapId, compact = false }: { mapId: MapId; compact?: boolean }) {
  const cfg = MAPS[mapId];
  const [selectedPointId, setSelectedPointId] = useState<string>(cfg.points[0]?.id ?? '');
  const activePoint = cfg.points.find((p) => p.id === selectedPointId) ?? cfg.points[0];

  return (
    <div className="w-full h-full flex flex-col bg-[#0f1726] text-[#F4F0E7]">
      <div className="relative flex-1 min-h-[220px] w-full overflow-hidden">
        <svg
          viewBox="0 0 800 430"
          className="w-full h-full object-contain select-none"
          role="img"
          aria-label={cfg.title}
        >
          <defs>
            <marker id="arrow-gold" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#e8b85b" />
            </marker>
            <marker id="arrow-red" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#d9534f" />
            </marker>
          </defs>

          {/* Subtle archival latitude/longitude grid */}
          <g stroke="#ffffff" strokeOpacity="0.06" strokeWidth="1">
            {[100, 200, 300, 400, 500, 600, 700].map((x) => (
              <line key={`vx-${x}`} x1={x} y1={0} x2={x} y2={430} />
            ))}
            {[86, 172, 258, 344].map((y) => (
              <line key={`hy-${y}`} x1={0} y1={y} x2={800} y2={y} />
            ))}
          </g>

          {cfg.renderGeography()}

          {/* Compass rose */}
          <g transform="translate(742, 62)" opacity="0.85">
            <circle r="22" fill="#101827" stroke="#c6a15b" strokeWidth="1.2" />
            <path d="M 0 -16 L 4 0 L 0 16 L -4 0 Z" fill="#c6a15b" />
            <path d="M -16 0 L 0 -4 L 16 0 L 0 4 Z" fill="#806744" />
            <text x="0" y="-26" textAnchor="middle" fill="#e8c887" fontSize="11" fontWeight="700">B</text>
          </g>

          {/* Interactive Historical Markers */}
          {cfg.points.map((pt) => {
            const isSelected = activePoint?.id === pt.id;
            return (
              <g
                key={pt.id}
                transform={`translate(${pt.x}, ${pt.y})`}
                onClick={() => setSelectedPointId(pt.id)}
                className="cursor-pointer"
              >
                {isSelected && (
                  <circle r="16" fill="#c6a15b" fillOpacity="0.22" stroke="#c6a15b" strokeWidth="1.5" />
                )}
                <circle
                  r={pt.highlight ? 8 : 6.5}
                  fill={isSelected || pt.highlight ? '#c6a15b' : '#f4f0e7'}
                  stroke="#101827"
                  strokeWidth="2"
                />
                <rect
                  x={12}
                  y={-13}
                  width={Math.min(210, pt.label.length * 7.2 + 16)}
                  height={24}
                  rx={4}
                  fill="#101827"
                  fillOpacity="0.88"
                  stroke={isSelected ? '#c6a15b' : '#806744'}
                  strokeWidth="1"
                />
                <text x={20} y={3} fill="#f4f0e7" fontSize="11.5" fontWeight="600">
                  {pt.label}
                </text>
              </g>
            );
          })}

          {/* Cartouche header */}
          <rect x="16" y="14" width="380" height="44" rx="4" fill="#101827" fillOpacity="0.9" stroke="#806744" strokeWidth="1" />
          <text x="28" y="33" fill="#e8c887" fontSize="11.5" fontWeight="700" letterSpacing="0.8">
            {cfg.title}
          </text>
          <text x="28" y="49" fill="#cbd5e1" fontSize="10">
            {cfg.scaleText}
          </text>
        </svg>
      </div>

      {!compact && activePoint && (
        <div className="px-4 py-3 border-t border-[#806744]/30 bg-[#171C29] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#C6A15B]">{activePoint.label}</p>
            <p className="text-xs text-[#F4F0E7]/90 leading-relaxed mt-0.5">{activePoint.detail}</p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0 flex-wrap">
            {cfg.points.map((pt) => (
              <button
                key={pt.id}
                type="button"
                onClick={() => setSelectedPointId(pt.id)}
                className={`px-2.5 py-1 text-xs rounded transition-colors cursor-pointer whitespace-nowrap ${
                  activePoint.id === pt.id
                    ? 'bg-[#C6A15B] text-[#101827] font-semibold'
                    : 'bg-[#101827] text-[#F4F0E7]/80 hover:text-[#F4F0E7] border border-[#806744]/40'
                }`}
              >
                {pt.label.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
