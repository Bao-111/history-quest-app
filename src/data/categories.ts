import type { BadgeDefinition, HistoricalCategory } from '../types/history';

export const HISTORICAL_CATEGORIES: HistoricalCategory[] = [
  {
    id: 'vietnam',
    name: 'Lịch sử Việt Nam',
    subtitle: 'Từ văn minh Đông Sơn đến Điện Biên Phủ 1954',
    eraRange: 'TK VII TCN – Thế kỷ XX',
    region: 'Việt Nam · Đông Nam Á',
    centuryTag: 'Cổ đại – Hiện đại',
    civilization: 'Văn minh Việt cổ & Đại Việt',
    coverImageId: 'PLATE-VN-DONGSON',
    backdropImageId: 'BG-VN-DBP',
    shortDescription:
      'Hành trình dựng nước và giữ nước qua di sản Trống đồng Đông Sơn, hào khí Đông A và chiến thắng lừng lẫy Điện Biên Phủ.',
  },
  {
    id: 'egypt',
    name: 'Văn minh Ai Cập',
    subtitle: 'Quà tặng của sông Nile và các Pharaoh',
    eraRange: '3100 TCN – 30 TCN',
    region: 'Bắc Phi · Thung lũng sông Nile',
    centuryTag: 'Thiên niên kỷ IV – I TCN',
    civilization: 'Ai Cập cổ đại',
    coverImageId: 'PLATE-EG-GIZA',
    backdropImageId: 'BG-DAWN-SKY',
    shortDescription:
      'Khám phá bí ẩn Kim tự tháp Giza, chữ tượng hình, nghệ thuật ướp xác và tri thức thiên văn – thủy lợi bên bờ sông Nile.',
  },
  {
    id: 'greece',
    name: 'Hy Lạp cổ đại',
    subtitle: 'Cái nôi của dân chủ, triết học và kiến trúc',
    eraRange: '800 TCN – 146 TCN',
    region: 'Địa Trung Hải · Bán đảo Balkan',
    centuryTag: 'TK VIII – II TCN',
    civilization: 'Thành bang Hy Lạp (Polis)',
    coverImageId: 'PLATE-GR-PARTHENON',
    backdropImageId: 'BG-SEA-WAVE',
    shortDescription:
      'Bước lên đỉnh Acropolis chiêm ngưỡng đền Parthenon, tìm hiểu thể chế dân chủ Athens và di sản tư tưởng của Socrates, Plato, Aristotle.',
  },
  {
    id: 'rome',
    name: 'Đế chế La Mã',
    subtitle: 'Luật pháp, kỹ thuật vòm cuốn và Mare Nostrum',
    eraRange: '753 TCN – 476 SCN',
    region: 'Châu Âu & Địa Trung Hải',
    centuryTag: 'TK VIII TCN – TK V SCN',
    civilization: 'Cộng hòa & Đế chế La Mã',
    coverImageId: 'PLATE-RM-COLOSSEUM',
    backdropImageId: 'BG-ANCIENT-CHARIOT',
    shortDescription:
      'Giải mã sức mạnh tổ chức của quân đoàn Legion, Đấu trường Colosseum, hệ thống luật dân sự và mạng lưới đường lát đá nối liền ba châu lục.',
  },
  {
    id: 'china',
    name: 'Trung Hoa cổ đại',
    subtitle: 'Bách gia chư tử, Trường Thành và Con đường Tơ lụa',
    eraRange: '1600 TCN – 1644 SCN',
    region: 'Đông Á · Lưu vực Hoàng Hà – Trường Giang',
    centuryTag: 'TK XVI TCN – TK XVII',
    civilization: 'Văn minh Hoa Hạ',
    coverImageId: 'BG-CHINA-SIEGE',
    backdropImageId: 'BG-CHINA-SIEGE',
    shortDescription:
      'Tìm hiểu tiến trình thống nhất thời Tần – Hán, Tứ đại phát minh và huyết mạch giao thương Con đường Tơ lụa nối Á – Âu.',
  },
  {
    id: 'japan',
    name: 'Nhật Bản',
    subtitle: 'Từ thành cổ Samurai đến Minh Trị Duy Tân',
    eraRange: '1185 – 1912',
    region: 'Đông Á · Quần đảo Nhật Bản',
    centuryTag: 'TK XII – XX',
    civilization: 'Văn hóa Võ sĩ đạo & Edo',
    coverImageId: 'PLATE-JP-CASTLE',
    backdropImageId: 'BG-INK-CAVALRY',
    shortDescription:
      'Khám phá kiến trúc thành trì chống động đất, 260 năm hòa bình thời Mạc phủ Tokugawa và cú chuyển mình hiện đại hóa ngoạn mục thời Minh Trị.',
  },
  {
    id: 'europe',
    name: 'Lịch sử châu Âu',
    subtitle: 'Phục Hưng nhân văn và Kỷ nguyên Phát kiến',
    eraRange: 'Thế kỷ XIV – XVIII',
    region: 'Châu Âu & Đại Tây Dương',
    centuryTag: 'TK XIV – XVIII',
    civilization: 'Châu Âu Phục Hưng & Cận đại',
    coverImageId: 'MAP-EU-DISCOVERY',
    backdropImageId: 'BG-SEA-WAVE',
    shortDescription:
      'Theo dấu những chuyến hải trình vượt đại dương, sự phục sinh nghệ thuật – khoa học ở Florence và chuyển dịch quyền lực toàn cầu.',
  },
  {
    id: 'revolutions',
    name: 'Các cuộc cách mạng',
    subtitle: 'Bước ngoặt công nghiệp, tư tưởng và thể chế',
    eraRange: 'Thế kỷ XVII – XX',
    region: 'Toàn cầu',
    centuryTag: 'TK XVII – XX',
    civilization: 'Thời đại Cách mạng',
    coverImageId: 'PLATE-INV-ARCHIVE',
    backdropImageId: 'BG-DAWN-SKY',
    shortDescription:
      'Phân tích nguyên nhân sâu xa của Cách mạng Công nghiệp, Cách mạng Pháp 1789 và phong trào giải phóng dân tộc thế kỷ XX.',
  },
  {
    id: 'wars',
    name: 'Các cuộc chiến tranh',
    subtitle: 'Nghệ thuật quân sự, địa chiến lược và bài học hòa bình',
    eraRange: 'Cổ đại – Thế kỷ XX',
    region: 'Toàn cầu',
    centuryTag: 'Liên thế kỷ',
    civilization: 'Lịch sử Quân sự Thế giới',
    coverImageId: 'BG-ANCIENT-CHARIOT',
    backdropImageId: 'BG-VN-DBP',
    shortDescription:
      'Từ chiến xa cổ đại, chiến thuật kỵ binh thảo nguyên đến chiến dịch Điện Biên Phủ 1954 — hiểu rõ vì sao chiến lược quyết định cục diện.',
  },
  {
    id: 'figures',
    name: 'Những nhân vật lịch sử',
    subtitle: 'Những bộ óc và ý chí xoay chuyển dòng chảy thời đại',
    eraRange: 'Cổ đại – Hiện đại',
    region: 'Việt Nam & Thế giới',
    centuryTag: 'Liên thế kỷ',
    civilization: 'Chân dung Danh nhân',
    coverImageId: 'BG-INK-CAVALRY',
    backdropImageId: 'BG-INK-CAVALRY',
    shortDescription:
      'Gặp gỡ Trần Hưng Đạo, Đại tướng Võ Nguyên Giáp, Pericles, Julius Caesar, Tokugawa Ieyasu và những nhà tư tưởng làm thay đổi lịch sử.',
  },
  {
    id: 'inventions',
    name: 'Các phát minh vĩ đại',
    subtitle: 'Máy in Gutenberg, la bàn, thước thiên văn và động cơ hơi nước',
    eraRange: 'Cổ đại – Thế kỷ XIX',
    region: 'Á – Âu – Toàn cầu',
    centuryTag: 'TK II – XIX',
    civilization: 'Lịch sử Khoa học & Công nghệ',
    coverImageId: 'PLATE-INV-ARCHIVE',
    backdropImageId: 'BG-SEA-CAVE',
    shortDescription:
      'Lý giải vì sao một phát minh tưởng chừng đơn giản như chữ in rời hay la bàn từ tính lại tái định hình toàn bộ trật tự văn minh nhân loại.',
  },
];

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: 'first-expedition',
    name: 'Khởi Hành Bảo Tàng',
    description: 'Hoàn thành phiên thử thách đầu tiên tại HISTORY QUEST.',
    requirementText: 'Chơi 1 lượt thử thách bất kỳ',
    tier: 'bronze',
  },
  {
    id: 'archival-reader',
    name: 'Học Giả Thư Viện',
    description: 'Nghiên cứu và hoàn thành ít nhất 3 bài học lịch sử chuyên sâu.',
    requirementText: 'Hoàn thành 3 bài học trong Thư viện',
    tier: 'silver',
  },
  {
    id: 'sharp-historian',
    name: 'Sử Gia Tinh Anh',
    description: 'Đạt chuỗi 5 câu trả lời đúng liên tiếp trong Đấu trường.',
    requirementText: 'Chuỗi đúng liên tiếp >= 5',
    tier: 'gold',
  },
  {
    id: 'artifact-curator',
    name: 'Giám Tuyển Cổ Vật',
    description: 'Hoàn thành ít nhất 1 phiên giám định Bí Ẩn Hiện Vật.',
    requirementText: 'Hoàn thành chế độ Artifact Mystery',
    tier: 'silver',
  },
  {
    id: 'chronicle-master',
    name: 'Bậc Thầy Niên Biểu',
    description: 'Chinh phục thử thách sắp xếp Dòng Thời Gian với độ chính xác cao.',
    requirementText: 'Đạt >= 75% trong Timeline Challenge',
    tier: 'gold',
  },
  {
    id: 'grand-archivist',
    name: 'Đại Sử Quan Bảo Tàng',
    description: 'Tích lũy từ 1.500 XP trở lên trên hành trình khám phá lịch sử.',
    requirementText: 'Đạt 1.500 XP tổng cộng',
    tier: 'imperial',
  },
];

export const AVATAR_PRESETS = [
  { id: 'dongson', label: 'Trống Đồng', imageId: 'PLATE-VN-DONGSON' },
  { id: 'giza', label: 'Nhân Sư Giza', imageId: 'PLATE-EG-GIZA' },
  { id: 'parthenon', label: 'Acropolis', imageId: 'PLATE-GR-PARTHENON' },
  { id: 'colosseum', label: 'La Mã', imageId: 'PLATE-RM-COLOSSEUM' },
  { id: 'edo', label: 'Thành Cổ Edo', imageId: 'PLATE-JP-CASTLE' },
  { id: 'cavalry', label: 'Kỵ Binh Thủy Mặc', imageId: 'BG-INK-CAVALRY' },
];

export function getCategoryById(id: string): HistoricalCategory | undefined {
  return HISTORICAL_CATEGORIES.find((cat) => cat.id === id);
}
