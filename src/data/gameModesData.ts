import type { ArtifactCase, DetectiveCase, TimelineEventItem } from '../types/history';

export const TIMELINE_EVENTS: TimelineEventItem[] = [
  {
    id: 'tl-egypt-unify',
    title: 'Thống nhất Thượng – Hạ Ai Cập & Khởi dựng Vương quốc sông Nile',
    year: -3100,
    yearDisplay: 'k. 3100 TCN',
    era: 'Cổ đại',
    region: 'Ai Cập · Bắc Phi',
    categoryId: 'egypt',
    summary: 'Vua Narmer hợp nhất hai miền Thượng và Hạ Ai Cập, mở đầu hơn 3.000 năm văn minh các Pharaoh.',
    significance: 'Một trong những nhà nước thống nhất đầu tiên trên Trái Đất.',
    imageId: 'MAP-EG-NILE',
    source: 'Toby Wilkinson, "The Rise and Fall of Ancient Egypt"',
  },
  {
    id: 'tl-giza',
    title: 'Hoàn thiện Đại Kim tự tháp Giza của Pharaoh Khufu',
    year: -2560,
    yearDisplay: 'k. 2560 TCN',
    era: 'Cổ Vương quốc Ai Cập',
    region: 'Giza · Ai Cập',
    categoryId: 'egypt',
    summary: 'Công trình cao 146,6 m ghép từ khoảng 2,3 triệu khối đá vôi và granite với độ chuẩn thiên văn đáng kinh ngạc.',
    significance: 'Kỳ quan duy nhất trong Bảy Kỳ quan Thế giới Cổ đại còn tồn tại đến ngày nay.',
    imageId: 'PLATE-EG-GIZA',
    source: 'UNESCO World Heritage Centre',
  },
  {
    id: 'tl-kadesh',
    title: 'Trận chiến xa Kadesh & Hòa ước song phương cổ nhất thế giới',
    year: -1274,
    yearDisplay: '1274 TCN',
    era: 'Thời đại Đồ đồng Muộn',
    region: 'Cận Đông · Syria',
    categoryId: 'wars',
    summary: 'Cuộc đụng độ chiến xa lớn giữa Ai Cập (Ramesses II) và Hittite, dẫn tới Hòa ước Kadesh (1259 TCN).',
    significance: 'Đặt nền móng cho khái niệm hiệp ước hòa bình thành văn trong quan hệ quốc tế.',
    imageId: 'BG-ANCIENT-CHARIOT',
    source: 'United Nations Treaty of Kadesh Archive',
  },
  {
    id: 'tl-parthenon',
    title: 'Khánh thành Đền Parthenon trên đỉnh Acropolis, Athens',
    year: -432,
    yearDisplay: '432 TCN',
    era: 'Hy Lạp Cổ điển',
    region: 'Athens · Hy Lạp',
    categoryId: 'greece',
    summary: 'Biểu tượng kiến trúc Doric thời hoàng kim Pericles với kỹ thuật hiệu chỉnh quang học bậc thầy.',
    significance: 'Đỉnh cao thẩm mỹ cổ điển gắn liền với bình minh nền dân chủ Athens.',
    imageId: 'PLATE-GR-PARTHENON',
    source: 'UNESCO World Heritage Centre — Acropolis',
  },
  {
    id: 'tl-dongson',
    title: 'Chế tác Trống đồng Ngọc Lũ — Đỉnh cao văn minh Đông Sơn',
    year: -250,
    yearDisplay: 'TK III – II TCN',
    era: 'Văn hóa Đông Sơn',
    region: 'Bắc Bộ · Việt Nam',
    categoryId: 'vietnam',
    summary: 'Kiệt tác đúc đồng thau khắc họa ngôi sao 14 cánh, chim Lạc và đời sống lễ hội cư dân Việt cổ.',
    significance: 'Khẳng định chiều sâu nền văn minh bản địa Việt Nam thời Văn Lang – Âu Lạc.',
    imageId: 'PLATE-VN-DONGSON',
    source: 'Bảo tàng Lịch sử Quốc gia Việt Nam',
  },
  {
    id: 'tl-qin-unify',
    title: 'Nhà Tần thống nhất Trung Hoa, chuẩn hóa văn tự & đo lường',
    year: -221,
    yearDisplay: '221 TCN',
    era: 'Nhà Tần',
    region: 'Trung Quốc · Đông Á',
    categoryId: 'china',
    summary: 'Chấm dứt hơn hai thế kỷ Chiến Quốc, mở đầu mô hình nhà nước trung ương tập quyền Đông Á.',
    significance: 'Thống nhất chữ viết, tiền tệ, đo lường và nối liền các đoạn Trường Thành.',
    imageId: 'BG-CHINA-SIEGE',
    source: 'Tư Mã Thiên, "Sử ký"',
  },
  {
    id: 'tl-silkroad',
    title: 'Sứ giả Trương Khiên xuất sứ Tây Vực, khai thông Con đường Tơ lụa',
    year: -138,
    yearDisplay: '138 TCN',
    era: 'Nhà Tây Hán',
    region: 'Trung Quốc – Trung Á',
    categoryId: 'china',
    summary: 'Chuyến đi 13 năm mở ra mạng lưới giao thương và giao lưu văn hóa xuyên lục địa Á – Âu.',
    significance: 'Kết nối văn minh Đông Á, Ấn Độ, Ba Tư và thế giới Địa Trung Hải.',
    imageId: 'MAP-CN-SILKROAD',
    source: 'UNESCO Silk Roads Programme',
  },
  {
    id: 'tl-colosseum',
    title: 'Quảng trường La Mã & Đấu trường Colosseum',
    year: 80,
    yearDisplay: '80 SCN',
    era: 'Đế chế La Mã',
    region: 'Rome · Ý',
    categoryId: 'rome',
    summary: 'Forum Romanum cùng Đấu trường Colosseum 50.000 chỗ trở thành biểu tượng quyền lực và kỹ thuật xây dựng La Mã.',
    significance: 'Tuyệt tác kết cấu vòm cuốn và nguyên mẫu của các sân vận động hiện đại.',
    imageId: 'ART-ROME-FORUM',
    source: 'UNESCO World Heritage Centre — Rome',
  },
  {
    id: 'tl-india-gupta',
    title: 'Thời kỳ Hoàng kim Gupta & Phát minh số 0 tại Ấn Độ',
    year: 500,
    yearDisplay: 'k. 500 SCN',
    era: 'Văn minh Ấn Độ',
    region: 'Lưu vực sông Hằng · Ấn Độ',
    categoryId: 'china',
    summary: 'Các học giả Ấn Độ hoàn thiện hệ thập phân kèm số 0, đồng thời nở rộ kiến trúc đền tháp và đại học Nalanda.',
    significance: 'Đặt nền móng cho toàn bộ toán học, thương mại và khoa học máy tính hiện đại.',
    imageId: 'ART-INDIA-GANGES',
    source: 'Georges Ifrah, "The Universal History of Numbers"',
  },
  {
    id: 'tl-rome-peak',
    title: 'Đế chế La Mã đạt cương vực cực đại dưới thời Hoàng đế Trajan',
    year: 117,
    yearDisplay: '117 SCN',
    era: 'Pax Romana',
    region: 'Châu Âu & Địa Trung Hải',
    categoryId: 'rome',
    summary: 'Đế chế trải dài từ đảo Anh tới Lưỡng Hà, bao bọc trọn Địa Trung Hải ("Mare Nostrum").',
    significance: 'Đỉnh cao thống nhất hành chính, pháp luật và giao thương của thế giới cổ đại phương Tây.',
    imageId: 'MAP-RM-MEDITERRANEAN',
    source: 'Oxford Classical Atlas',
  },
  {
    id: 'tl-bachdang',
    title: 'Chiến thắng Bạch Đằng đại phá quân Nguyên – Mông',
    year: 1288,
    yearDisplay: '1288',
    era: 'Nhà Trần · Đại Việt',
    region: 'Quảng Ninh – Hải Phòng · Việt Nam',
    categoryId: 'figures',
    summary: 'Hưng Đạo Đại Vương Trần Quốc Tuấn nhử đoàn chiến thuyền Ô Mã Nhi vào bãi cọc ngầm đúng lúc nước triều rút.',
    significance: 'Kết thúc hoàn toàn ba cuộc xâm lược của đế chế Nguyên – Mông, khẳng định hào khí Đông A.',
    imageId: 'ART-VN-BACHDANG-DIORAMA',
    source: 'Đại Việt Sử ký Toàn thư',
  },
  {
    id: 'tl-florence',
    title: 'Phong trào Phục Hưng bùng nổ tại Florence (Ý)',
    year: 1436,
    yearDisplay: '1436 · TK XV',
    era: 'Thời Phục Hưng',
    region: 'Florence · Ý',
    categoryId: 'europe',
    summary: 'Kiến trúc sư Brunelleschi hoàn tất mái vòm nhà thờ Florence; chủ nghĩa Nhân văn tôn vinh tri thức, hội họa và khoa học thực nghiệm.',
    significance: 'Đặt nền móng cho sự tái sinh nghệ thuật, giải phẫu học và tư duy khoa học hiện đại.',
    imageId: 'PLATE-EU-FLORENCE',
    source: 'UNESCO World Heritage Centre — Florence',
  },
  {
    id: 'tl-gutenberg',
    title: 'Johannes Gutenberg hoàn thiện máy in chữ rời kim loại tại Mainz',
    year: 1450,
    yearDisplay: 'k. 1450',
    era: 'Thời Phục Hưng',
    region: 'Mainz · Đức',
    categoryId: 'inventions',
    summary: 'Cách mạng hóa việc sản xuất sách, mở đầu kỷ nguyên phổ cập tri thức và xuất bản đại chúng.',
    significance: 'Động lực truyền bá tư tưởng Nhân văn và Cách mạng Khoa học.',
    imageId: 'PLATE-INV-ARCHIVE',
    source: 'Gutenberg Museum Mainz',
  },
  {
    id: 'tl-discovery',
    title: 'Đoàn thám hiểm Magellan – Elcano hoàn thành vòng quanh Trái Đất',
    year: 1522,
    yearDisplay: '1519 – 1522',
    era: 'Kỷ nguyên Phát kiến Địa lý',
    region: 'Toàn cầu · Đại dương',
    categoryId: 'europe',
    summary: 'Các con tàu vượt Đại Tây Dương, Thái Bình Dương và Ấn Độ Dương, hoàn tất hành trình liên thông các đại dương và vẽ lại bản đồ thế giới.',
    significance: 'Chứng minh thực nghiệm Trái Đất hình cầu và khởi đầu kết nối hàng hải toàn cầu.',
    imageId: 'ART-WORLD-MAP',
    source: 'British Library Cartography',
  },
  {
    id: 'tl-edo',
    title: 'Tokugawa Ieyasu thiết lập Mạc phủ Edo tại Nhật Bản',
    year: 1603,
    yearDisplay: '1603',
    era: 'Thời Edo',
    region: 'Edo (Tokyo) · Nhật Bản',
    categoryId: 'japan',
    summary: 'Mở ra hơn 260 năm hòa bình nội địa, phát triển văn hóa đô thị, học vấn và kiến trúc thành trì.',
    significance: 'Tạo nền tảng xã hội kỷ luật giúp Nhật Bản bứt phá mạnh mẽ vào thời Minh Trị (1868).',
    imageId: 'PLATE-JP-CASTLE',
    source: 'Andrew Gordon, "A Modern History of Japan"',
  },
  {
    id: 'tl-napoleon-code',
    title: 'Ban hành Bộ luật Dân sự Napoléon tại Pháp',
    year: 1804,
    yearDisplay: '1804',
    era: 'Hậu Cách mạng Pháp',
    region: 'Pháp · Châu Âu',
    categoryId: 'revolutions',
    summary: 'Hệ thống hóa quyền bình đẳng công dân trước pháp luật và xóa bỏ đặc quyền phong kiến tại châu Âu.',
    significance: 'Trở thành hình mẫu của hệ thống luật dân sự tại hàng chục quốc gia trên thế giới.',
    imageId: 'ART-NAPOLEON-EXILE',
    source: 'Andrew Roberts, "Napoleon: A Life"',
  },
  {
    id: 'tl-industrial',
    title: 'Cách mạng Công nghiệp & Kỷ nguyên Đường sắt Hơi nước tại Anh',
    year: 1825,
    yearDisplay: '1769 – 1825',
    era: 'Cách mạng Công nghiệp',
    region: 'Anh · Châu Âu',
    categoryId: 'revolutions',
    summary: 'Từ động cơ hơi nước James Watt (1769) đến tuyến đường sắt công cộng đầu tiên (1825), cơ khí hóa toàn bộ sản xuất và giao thông.',
    significance: 'Chuyển đổi căn bản nền kinh tế nông nghiệp thủ công sang công nghiệp hiện đại.',
    imageId: 'PLATE-REV-STEAM',
    source: 'National Railway Museum UK',
  },
  {
    id: 'tl-dienbienphu',
    title: 'Chiến thắng Điện Biên Phủ "Lừng lẫy năm châu, chấn động địa cầu"',
    year: 1954,
    yearDisplay: '07/05/1954',
    era: 'Thế kỷ XX · Hiện đại',
    region: 'Điện Biên · Việt Nam',
    categoryId: 'vietnam',
    summary: 'Sau 56 ngày đêm chiến đấu anh dũng theo phương châm "Đánh chắc, tiến chắc", bộ đội Việt Nam làm chủ hoàn toàn tập đoàn cứ điểm.',
    significance: 'Mở đường ký Hiệp định Genève, giáng đòn quyết định vào chủ nghĩa thực dân cũ trên toàn thế giới.',
    imageId: 'BG-VN-DBP',
    source: 'Bảo tàng Chiến thắng Lịch sử Điện Biên Phủ',
  },
  {
    id: 'tl-vn-1975',
    title: 'Đại thắng Mùa Xuân — Giải phóng miền Nam, Thống nhất Đất nước',
    year: 1975,
    yearDisplay: '30/04/1975',
    era: 'Thế kỷ XX · Hiện đại',
    region: 'Sài Gòn · Việt Nam',
    categoryId: 'vietnam',
    summary: '11h30 ngày 30/4/1975, Chiến dịch Hồ Chí Minh toàn thắng, thu non sông Việt Nam về một mối.',
    significance: 'Mở ra kỷ nguyên độc lập, thống nhất, hòa bình và phát triển của dân tộc Việt Nam.',
    imageId: 'ART-VN-1975',
    source: 'Bảo tàng Lịch sử Quân sự Việt Nam',
  },
  {
    id: 'tl-haibatrung',
    title: 'Khởi nghĩa Hai Bà Trưng dựng nền tự chủ tại Mê Linh',
    year: 40,
    yearDisplay: '40 SCN',
    era: 'Thế kỷ I · Việt Nam',
    region: 'Mê Linh · Giao Chỉ',
    categoryId: 'vietnam',
    summary: 'Trưng Trắc và Trưng Nhị phất cờ tụ nghĩa đánh đuổi Thái thú Tô Định, thu phục 65 thành và lập quốc tự chủ.',
    significance: 'Cuộc khởi nghĩa quy mô lớn đầu tiên chống Bắc thuộc, khẳng định bản lĩnh dân tộc và vai trò phụ nữ Việt Nam.',
    imageId: 'ART-VN-HAIBATRUNG',
    source: 'Đại Việt Sử ký Toàn thư',
  },
  {
    id: 'tl-alexander',
    title: 'Cuộc viễn chinh của Alexander Đại Đế mở ra Kỷ nguyên Hy Lạp hóa',
    year: -334,
    yearDisplay: '334 – 323 TCN',
    era: 'Hy Lạp Hóa',
    region: 'Địa Trung Hải – Ba Tư – Ấn Độ',
    categoryId: 'greece',
    summary: 'Alexander Đại Đế dẫn quân từ Macedonia chinh phục Đế chế Ba Tư tới lưu vực sông Ấn, sáng lập hàng loạt đô thị Alexandria.',
    significance: 'Thúc đẩy cuộc giao thoa văn hóa và khoa học sâu rộng nhất thời cổ đại giữa phương Đông và phương Tây.',
    imageId: 'ART-ALEXANDER-GREAT',
    source: 'Arrian, "Anabasis of Alexander"',
  },
  {
    id: 'tl-sistine',
    title: 'Michelangelo hoàn thiện trần bích họa Nhà nguyện Sistine',
    year: 1512,
    yearDisplay: '1508 – 1512',
    era: 'Phục Hưng Đỉnh cao',
    region: 'Rome · Ý',
    categoryId: 'europe',
    summary: 'Chuỗi bích họa kiệt tác gồm "Chúa Tạo dựng Adam" tôn vinh giải phẫu học, phối cảnh và tinh thần Nhân văn Phục Hưng.',
    significance: 'Một trong những thành tựu nghệ thuật vĩ đại nhất của thời đại Phục Hưng châu Âu.',
    imageId: 'ART-SISTINE-ADAM',
    source: 'Musei Vaticani Archive',
  },
  {
    id: 'tl-enlightenment',
    title: 'Trào lưu Triết học Ánh sáng & Văn hóa Salon châu Âu',
    year: 1751,
    yearDisplay: 'TK XVIII (1751)',
    era: 'Thời đại Khai sáng',
    region: 'Pháp & Châu Âu',
    categoryId: 'revolutions',
    summary: 'Bộ Bách khoa toàn thư của Diderot cùng tư tưởng Montesquieu, Voltaire, Rousseau lan tỏa lý tưởng tự do và pháp quyền.',
    significance: 'Đặt nền móng lý luận trực tiếp cho Cách mạng Mỹ (1776) và Cách mạng Pháp (1789).',
    imageId: 'ART-EU-SALON',
    source: 'Oxford History of the Enlightenment',
  },
];

export const DETECTIVE_CASES: DetectiveCase[] = [
  {
    id: 'det-dbp',
    categoryId: 'vietnam',
    difficulty: 'medium',
    codename: 'Hồ sơ #01 — Mật lệnh giữa lòng chảo Tây Bắc',
    imageId: 'MAP-VN-DBP',
    backdropImageId: 'BG-VN-DBP',
    clues: [
      'Manh mối 1 (Địa hình): Diễn ra tại một thung lũng lòng chảo rộng khoảng 18 km × 6–8 km ở Tây Bắc Việt Nam, nơi có sân bay dã chiến và 49 cứ điểm phòng ngự kiên cố.',
      'Manh mối 2 (Bước ngoặt): Vào ngày 26/1/1954, vị Tổng Tư lệnh đã ra mệnh lệnh táo bạo nhất đời mình: tạm dừng giờ nổ súng, kéo pháo ra để chuyển phương châm tác chiến.',
      'Manh mối 3 (Đỉnh điểm): Kết thúc lúc 17h30 ngày 7/5/1954 khi lá cờ Quyết chiến Quyết thắng phấp phới trên nóc hầm chỉ huy của tướng De Castries.',
    ],
    question: 'Sự kiện lịch sử nào đang được mã hóa trong hồ sơ trên?',
    options: [
      'Chiến dịch Điện Biên Phủ (1954)',
      'Chiến dịch Biên giới Thu – Đông (1950)',
      'Chiến thắng Ngọc Hồi – Đống Đa (1789)',
      'Chiến thắng Bạch Đằng (938)',
    ],
    correctIndex: 0,
    solutionTitle: 'Chiến dịch Điện Biên Phủ (13/3 – 7/5/1954)',
    deepDive: {
      whyCorrect:
        'Ba dữ kiện — lòng chảo 49 cứ điểm, quyết định chuyển phương châm 26/1/1954 của Đại tướng Võ Nguyên Giáp và thời khắc 17h30 ngày 7/5/1954 tại hầm Đờ Cát — định danh duy nhất Chiến dịch Điện Biên Phủ.',
      wrongOptionsContrast:
        'Chiến dịch Biên giới diễn ra tại Cao Bằng – Lạng Sơn năm 1950; Ngọc Hồi – Đống Đa diễn ra năm 1789 do Quang Trung chỉ huy; Bạch Đằng năm 938 do Ngô Quyền chỉ huy.',
      causalChain: {
        cause: 'Kế hoạch Navarre muốn biến Điện Biên Phủ thành cái bẫy thu hút và tiêu diệt chủ lực Việt Minh.',
        decisionOrTurningPoint:
          'Ta chuyển sang "Đánh chắc, tiến chắc", huy động toàn dân mở đường, kéo pháo lên núi cao vây ngược địch trong lòng chảo.',
        longTermImpact:
          'Buộc thực dân Pháp ký Hiệp định Genève, chấm dứt chế độ thuộc địa tại Đông Dương.',
      },
      sources: ['Võ Nguyên Giáp, "Điện Biên Phủ — Điểm hẹn lịch sử"'],
      followUpSuggestions: [
        'Vì sao pháo binh Pháp ở Điện Biên Phủ không thể bắn trúng trận địa pháo Việt Nam đặt trên sườn núi?',
        'Đồi A1 có ý nghĩa chiến thuật như thế nào trong đợt tiến công cuối cùng?',
      ],
    },
  },
  {
    id: 'det-tranhungdao',
    categoryId: 'figures',
    difficulty: 'easy',
    codename: 'Hồ sơ #02 — Vị danh tướng của Hào khí Đông A',
    imageId: 'BG-INK-CAVALRY',
    backdropImageId: 'BG-INK-CAVALRY',
    clues: [
      'Manh mối 1 (Tác phẩm): Ông là tác giả thiên áng văn chính luận bất hủ "Hịch tướng sĩ", kêu gọi binh sĩ rèn luyện tinh thần sẵn sàng hy sinh vì đất nước.',
      'Manh mối 2 (Nhân cách): Vì đại cục quốc gia trước họa ngoại xâm, ông đã chủ động gác lại mối hiềm khích gia tộc, tắm cho Trần Quang Khải để củng cố đoàn kết nội bộ.',
      'Manh mối 3 (Chiến công): Ông giữ chức Quốc công Tiết chế, chỉ huy quân dân Đại Việt đánh bại đại quân Nguyên – Mông bằng trận địa cọc lừng danh năm 1288.',
    ],
    question: 'Nhân vật lịch sử kiệt xuất nào là chủ nhân của hồ sơ này?',
    options: [
      'Hưng Đạo Đại Vương Trần Quốc Tuấn',
      'Lý Thường Kiệt',
      'Hoàng đế Quang Trung (Nguyễn Huệ)',
      'Lê Lợi (Lê Thái Tổ)',
    ],
    correctIndex: 0,
    solutionTitle: 'Hưng Đạo Đại Vương Trần Quốc Tuấn (1228 – 1300)',
    deepDive: {
      whyCorrect:
        'Trần Quốc Tuấn (Trần Hưng Đạo) hội tụ cả ba dấu ấn không thể nhầm lẫn: tác giả "Hịch tướng sĩ", tấm gương đại đoàn kết với Trần Quang Khải và tổng chỉ huy đại thắng Bạch Đằng năm 1288.',
      wrongOptionsContrast:
        'Lý Thường Kiệt sống thời Lý (kháng chiến chống Tống TK XI); Lê Lợi lãnh đạo khởi nghĩa Lam Sơn (TK XV); Quang Trung đại phá quân Thanh năm 1789.',
      causalChain: {
        cause: 'Đại Việt đối mặt đế chế quân sự hùng mạnh nhất thế giới thế kỷ XIII.',
        decisionOrTurningPoint:
          'Xây dựng khối đoàn kết hoàng tộc – toàn dân (Hội nghị Diên Hồng) và chiến lược đánh vào hậu cần, thủy chiến.',
        longTermImpact:
          'Bảo vệ toàn vẹn độc lập dân tộc và để lại di huấn bất hủ "Khoan thư sức dân".',
      },
      sources: ['Đại Việt Sử ký Toàn thư — Bản kỷ nhà Trần'],
      followUpSuggestions: [
        'Tư tưởng "Khoan thư sức dân" của Trần Hưng Đạo có giá trị thực tiễn gì với quản trị hiện đại?',
      ],
    },
  },
  {
    id: 'det-gutenberg',
    categoryId: 'inventions',
    difficulty: 'easy',
    codename: 'Hồ sơ #03 — Cuộc cách mạng từ xưởng kim hoàn Mainz',
    imageId: 'PLATE-INV-ARCHIVE',
    backdropImageId: 'BG-SEA-CAVE',
    clues: [
      'Manh mối 1 (Xuất thân): Ông vốn là một thợ kim hoàn am hiểu kỹ thuật đúc hợp kim chính xác tại thành phố Mainz (Đức) vào thế kỷ XV.',
      'Manh mối 2 (Sáng chế): Ông kết hợp khuôn đúc chữ cái kim loại rời, mực in gốc dầu và nguyên lý máy ép nho để nhân bản văn bản nhanh gấp hàng trăm lần chép tay.',
      'Manh mối 3 (Tác phẩm tiêu biểu): Khoảng năm 1455, xưởng của ông xuất bản bộ Kinh Thánh 42 dòng nổi tiếng — bước ngoặt mở ra kỷ nguyên xuất bản đại chúng phương Tây.',
    ],
    question: 'Nhà phát minh nào được mô tả trong hồ sơ mật này?',
    options: [
      'Johannes Gutenberg',
      'Leonardo da Vinci',
      'James Watt',
      'Isaac Newton',
    ],
    correctIndex: 0,
    solutionTitle: 'Johannes Gutenberg (k. 1400 – 1468)',
    deepDive: {
      whyCorrect:
        'Nghề kim hoàn giúp Gutenberg chế tạo được hợp kim chì-thiếc-antimon dễ nóng chảy nhưng đủ cứng để đúc hàng nghìn con chữ rời đồng đều, tạo nên bộ Kinh Thánh 42 dòng năm 1455.',
      wrongOptionsContrast:
        'Leonardo da Vinci là danh họa/kỹ sư Ý; James Watt cải tiến máy hơi nước thế kỷ XVIII; Isaac Newton là nhà vật lý thế kỷ XVII.',
      causalChain: {
        cause: 'Tri thức châu Âu bị nghẽn cổ chai vì sách chép tay cực kỳ khan hiếm và đắt đỏ.',
        decisionOrTurningPoint:
          'Chế tạo hệ thống in chữ rời kim loại cơ khí hóa hoàn chỉnh tại Mainz.',
        longTermImpact:
          'Làm bùng nổ tỷ lệ biết chữ, báo chí, khoa học thực nghiệm và giáo dục đại chúng toàn cầu.',
      },
      sources: ['Gutenberg Museum Mainz', 'Elizabeth Eisenstein (1979)'],
      followUpSuggestions: [
        'Vì sao nghề thợ kim hoàn lại là nền tảng giúp Gutenberg giải quyết bài toán đúc chữ rời?',
      ],
    },
  } as DetectiveCase,
  {
    id: 'det-zhangqian',
    categoryId: 'china',
    difficulty: 'hard',
    codename: 'Hồ sơ #04 — Người tù 10 năm mở lối Á – Âu',
    imageId: 'MAP-CN-SILKROAD',
    backdropImageId: 'BG-CHINA-SIEGE',
    clues: [
      'Manh mối 1 (Khởi hành): Năm 138 TCN, ông rời kinh đô Trường An dẫn theo hơn 100 tùy tùng đi về vùng sa mạc phía Tây theo lệnh Hán Vũ Đế.',
      'Manh mối 2 (Thử thách): Ông bị quân Hung Nô bắt giữ suốt hơn 10 năm nhưng vẫn kiên quyết giữ nguyên cây cờ sứ giả nhà Hán và tìm cách trốn thoát để hoàn thành sứ mệnh.',
      'Manh mối 3 (Di sản): Khi trở về chỉ còn 2 người sống sót, bản đồ và ghi chép của ông đã chính thức khai thông tuyến giao thương huyền thoại nối Trung Hoa với Trung Á và Địa Trung Hải.',
    ],
    question: 'Nhà thám hiểm – ngoại giao cổ đại nào là nhân vật trong hồ sơ?',
    options: [
      'Trương Khiên (thời Tây Hán)',
      'Trịnh Hòa (thời Minh)',
      'Marco Polo (Venice)',
      'Tư Mã Thiên (thời Tây Hán)',
    ],
    correctIndex: 0,
    solutionTitle: 'Trương Khiên (164 – 114 TCN)',
    deepDive: {
      whyCorrect:
        'Sứ mệnh năm 138 TCN, hơn 10 năm bị Hung Nô giữ lại và việc khai thông tuyến đường bộ Tây Vực là câu chuyện có thật nổi tiếng nhất của Trương Khiên được ghi chép trong Sử ký Tư Mã Thiên.',
      wrongOptionsContrast:
        'Trịnh Hòa chỉ huy hạm đội đường biển thế kỷ XV; Marco Polo là thương nhân Ý đến Trung Quốc thế kỷ XIII; Tư Mã Thiên là sử gia viết lại hành trình của Trương Khiên.',
      causalChain: {
        cause: 'Tây Hán cần thông tin địa lý và đồng minh phía Tây để giải tỏa sức ép từ Hung Nô.',
        decisionOrTurningPoint:
          'Trương Khiên kiên trì hoàn tất hành trình kéo dài 13 năm tới tận vùng Fergana và Bactria.',
        longTermImpact:
          'Khai sinh Con đường Tơ lụa — hành lang giao lưu văn hóa lớn nhất thế giới cổ – trung đại.',
      },
      sources: ['Tư Mã Thiên, "Sử ký — Đại Uyển liệt truyện"'],
      followUpSuggestions: [
        'Giống "Hãn huyết bảo mã" (ngựa mồ hôi máu) mà Trương Khiên báo cáo về triều đình nhà Hán thực chất là gì?',
      ],
    },
  },
  {
    id: 'det-davinci',
    categoryId: 'europe',
    difficulty: 'medium',
    codename: 'Hồ sơ #05 — Bộ óc toàn năng bên mái vòm Florence',
    imageId: 'PLATE-EU-FLORENCE',
    backdropImageId: 'BG-DAWN-SKY',
    clues: [
      'Manh mối 1 (Phương pháp): Ông viết hàng nghìn trang ghi chép bằng chữ viết ngược (nhìn qua gương) về giải phẫu cơ thể người, dòng chảy nước và quang học.',
      'Manh mối 2 (Kỹ thuật): Ngoài hội họa, ông phác thảo bánh răng cơ khí, thiết bị bay lượn, cầu xoay dã chiến và xe bọc thép từ thế kỷ XV – XVI.',
      'Manh mối 3 (Kiệt tác): Bức chân dung người phụ nữ với nụ cười bí ẩn bằng kỹ thuật sfumato của ông hiện là báu vật nổi tiếng nhất tại Bảo tàng Louvre.',
    ],
    question: 'Danh nhân thời Phục Hưng nào đang được nhắc tới trong hồ sơ?',
    options: [
      'Leonardo da Vinci',
      'Johannes Gutenberg',
      'Galileo Galilei',
      'Christopher Columbus',
    ],
    correctIndex: 0,
    solutionTitle: 'Leonardo da Vinci (1452 – 1519)',
    deepDive: {
      whyCorrect:
        'Các sổ tay giải phẫu viết ngược, bản vẽ cơ khí tiên phong và bức Mona Lisa (kỹ thuật chuyển sắc sfumato) là dấu ấn không thể nhầm lẫn của Leonardo da Vinci.',
      wrongOptionsContrast:
        'Gutenberg là thợ kim hoàn Đức chế tạo máy in; Galileo là nhà thiên văn vật lý thế kỷ XVI–XVII; Columbus là nhà hàng hải.',
      causalChain: {
        cause: 'Môi trường xưởng nghề nghệ thuật – kỹ thuật cởi mở của Florence thời Phục Hưng.',
        decisionOrTurningPoint:
          'Leonardo kết hợp quan sát tự nhiên trực tiếp với toán học phối cảnh và giải phẫu học thực nghiệm.',
        longTermImpact:
          'Trở thành biểu tượng bất tử của "Con người toàn năng" (Homo Universalis) và tư duy liên ngành.',
      },
      sources: ['Walter Isaacson, "Leonardo da Vinci", Simon & Schuster (2017)'],
      followUpSuggestions: [
        'Kỹ thuật vẽ khói mờ Sfumato trong bức Mona Lisa tạo cảm giác nụ cười thay đổi bằng cách nào?',
      ],
    },
  },
  {
    id: 'det-watt-rail',
    categoryId: 'revolutions',
    difficulty: 'medium',
    codename: 'Hồ sơ #06 — Cuộc cách mạng từ hơi nước và than đá',
    imageId: 'PLATE-REV-STEAM',
    backdropImageId: 'BG-DAWN-SKY',
    clues: [
      'Manh mối 1 (Vấn đề kỹ thuật): Đầu thế kỷ XVIII, máy bơm nước trong các hầm mỏ than ở Anh quá cồng kềnh và đốt tốn nhiên liệu vì xi-lanh liên tục bị làm lạnh.',
      'Manh mối 2 (Đột phá 1769): Vị kỹ sư người Scotland tách riêng một bình ngưng tụ hơi nước, giảm tới ~75% lượng than tiêu thụ và thêm bánh đà quay tròn.',
      'Manh mối 3 (Di sản đo lường): Tên của ông ngày nay được chọn làm đơn vị quốc tế đo công suất vật lý (ký hiệu là W).',
    ],
    question: 'Nhà phát minh nào đã tạo nên bước ngoặt năng lượng trong hồ sơ trên?',
    options: [
      'James Watt',
      'Thomas Edison',
      'Albert Einstein',
      'Isaac Newton',
    ],
    correctIndex: 0,
    solutionTitle: 'James Watt (1736 – 1819)',
    deepDive: {
      whyCorrect:
        'Sáng chế bình ngưng tụ tách biệt năm 1769 của James Watt giúp động cơ hơi nước đủ gọn và tiết kiệm để lắp vào nhà máy dệt, tàu thủy và mở đường cho kỷ nguyên đường sắt.',
      wrongOptionsContrast:
        'Edison nổi tiếng với điện khí hóa cuối thế kỷ XIX; Newton (thế kỷ XVII) và Einstein (thế kỷ XX) không phát minh động cơ hơi nước.',
      causalChain: {
        cause: 'Nước Anh cần giải phóng sản xuất công nghiệp khỏi sự phụ thuộc vào guồng nước ven sông.',
        decisionOrTurningPoint:
          'James Watt cải tiến hiệu suất nhiệt và chuyển động quay cho máy hơi nước.',
        longTermImpact:
          'Kích hoạt Cách mạng Công nghiệp lần thứ nhất và ngành vận tải đường sắt toàn cầu.',
      },
      sources: ['Robert C. Allen, "The Industrial Revolution" (Oxford University Press)'],
      followUpSuggestions: [
        'Đầu máy xe lửa hơi nước đầu tiên đã làm thay đổi khái niệm múi giờ thống nhất ở Anh như thế nào?',
      ],
    },
  },
];

export const ARTIFACT_CASES: ArtifactCase[] = [
  {
    id: 'art-dongson',
    categoryId: 'vietnam',
    difficulty: 'easy',
    accessionNumber: 'ACC. VN-DS-001',
    artifactName: 'Trống đồng Ngọc Lũ',
    imageId: 'PLATE-VN-DONGSON',
    backdropImageId: 'BG-SEA-CAVE',
    visualClues:
      'Mặt tròn đúc nổi ngôi sao 14 cánh ở tâm, bao quanh bởi các vành hoa văn chim bay ngược chiều kim đồng hồ, nhà sàn mái cong và người giã gạo; thân có bốn quai kép.',
    materialAndDimensions: 'Hợp kim đồng thau (đồng, thiếc, chì) · Đường kính mặt ~79 cm · Cao ~63 cm',
    originOptions: [
      'Văn minh Đông Sơn (Việt Nam cổ đại)',
      'Đế chế La Mã (Bán đảo Ý)',
      'Văn minh Maya (Trung Mỹ)',
      'Vương quốc Ai Cập Cổ Vương quốc',
    ],
    correctOriginIndex: 0,
    eraOptions: [
      'Thế kỷ III – II TCN (Thời đại Kim khí)',
      'Thế kỷ XIX SCN (Thời cận đại)',
      'Thiên niên kỷ IV TCN (Thời đồ đá mới)',
      'Thế kỷ XVI SCN (Thời Phục Hưng)',
    ],
    correctEraIndex: 0,
    purposeOptions: [
      'Nhạc khí nghi lễ cầu mùa, hiệu lệnh tập hợp cộng đồng và biểu tượng uy quyền thủ lĩnh',
      'Thiết bị đo vĩ độ thiên văn trên tàu vượt Đại Tây Dương',
      'Nồi đúc tiền xu vàng của thương nhân châu Âu',
      'Bánh xe chiến xa dùng trên sa mạc',
    ],
    correctPurposeIndex: 0,
    curatorBrief:
      'Được phát hiện năm 1893 tại huyện Bình Lục, tỉnh Hà Nam và công nhận là Bảo vật Quốc gia Việt Nam. Trống đồng Ngọc Lũ đại diện cho trình độ mỹ thuật và luyện kim đỉnh cao nhất của văn hóa Đông Sơn.',
    deepDive: {
      whyCorrect:
        'Ngôi sao 14 cánh, họa tiết nhà sàn, thuyền độc mộc và đàn chim Lạc là hệ thống ký hiệu đặc hữu của cư dân Việt cổ vùng châu thổ sông Hồng thế kỷ III – II TCN.',
      wrongOptionsContrast:
        'Các nền văn minh La Mã, Maya hay Ai Cập không có truyền thống đúc trống đồng mặt lớn kiểu Heger I của Đông Nam Á cổ đại.',
      causalChain: {
        cause: 'Phát triển nông nghiệp lúa nước và kỹ nghệ luyện kim đồng bản địa.',
        decisionOrTurningPoint:
          'Nghệ nhân Đông Sơn làm chủ khuôn đúc nhiều mảnh phức tạp để khắc họa toàn bộ vũ trụ quan lên mặt trống.',
        longTermImpact:
          'Trở thành biểu tượng thiêng liêng của cội nguồn văn hóa Việt Nam.',
      },
      sources: ['Bảo tàng Lịch sử Quốc gia Việt Nam — Hồ sơ Bảo vật Quốc gia'],
      followUpSuggestions: [
        'Bốn loại trống đồng Heger được giới khảo cổ phân loại dựa trên những tiêu chí nào?',
      ],
    },
  },
  {
    id: 'art-astrolabe-press',
    categoryId: 'inventions',
    difficulty: 'medium',
    accessionNumber: 'ACC. EU-INV-1450',
    artifactName: 'Bộ Hiện vật Thiên văn – Hàng hải & Chữ in rời',
    imageId: 'PLATE-INV-ARCHIVE',
    backdropImageId: 'BG-SEA-CAVE',
    visualClues:
      'Đĩa đồng khắc vạch chia độ thiên văn (Astrolabe), la bàn hộp gỗ đặt trên trục cân bằng, khuôn gỗ/kim loại xếp ký tự Latinh rời ngược chiều và sổ phác thảo cơ khí.',
    materialAndDimensions: 'Đồng thau khắc tay, gỗ sồi, giấy da · Niên đại thế kỷ XV – XVI',
    originOptions: [
      'Châu Âu thời Phục Hưng (kế thừa tri thức Á – Hồi giáo)',
      'Thời đại Đồ đá cũ châu Phi',
      'Văn minh Inca vùng núi Andes',
      'Văn hóa Sa Huỳnh miền Trung Việt Nam',
    ],
    correctOriginIndex: 0,
    eraOptions: [
      'Thế kỷ XV – XVI (Phục Hưng & Kỷ nguyên Khám phá)',
      'Thế kỷ V TCN (Hy Lạp Cổ điển)',
      'Thế kỷ XXI (Kỷ nguyên số)',
      'Thiên niên kỷ III TCN (Cổ Vương quốc Ai Cập)',
    ],
    correctEraIndex: 0,
    purposeOptions: [
      'Định vị đại dương, đo góc thiên thể và nhân bản tri thức khoa học đại chúng',
      'Nghi lễ ướp xác Pharaoh trong lăng mộ',
      'Vũ khí công thành thời Chiến Quốc',
      'Trang sức đeo cổ của võ sĩ Samurai',
    ],
    correctPurposeIndex: 0,
    curatorBrief:
      'Tổ hợp hiện vật này minh họa sự giao thoa trí tuệ liên văn minh: la bàn khởi nguồn từ Trung Quốc, thước Astrolabe được thế giới Hồi giáo tinh chỉnh và kết hợp cùng kỹ thuật in chữ rời châu Âu thế kỷ XV.',
    deepDive: {
      whyCorrect:
        'Các ký tự Latinh đảo ngược (để khi ép mực lên giấy trở thành chữ xuôi), thước Astrolabe và la bàn hộp gỗ đặt trên trục gimbal (giữ mặt kim luôn phẳng khi tàu lắc) là chữ ký công nghệ không thể nhầm lẫn của kỷ nguyên Phục Hưng – Phát kiến Địa lý.',
      wrongOptionsContrast:
        'Văn minh Inca hay Ai Cập cổ đại không có bảng chữ cái Latinh in rời hay la bàn gimbal hàng hải đại dương.',
      causalChain: {
        cause: 'Nhu cầu mở rộng hàng hải viễn dương và truyền bá tri thức nhanh chóng tại châu Âu thế kỷ XV.',
        decisionOrTurningPoint:
          'Tiếp thu và tích hợp phát minh từ Trung Quốc, thế giới Ả Rập cùng cơ khí chính xác châu Âu.',
        longTermImpact:
          'Mở đường cho bản đồ thế giới hiện đại và Cách mạng Khoa học.',
      },
      sources: ['Science Museum London & Gutenberg Museum Mainz'],
      followUpSuggestions: [
        'Thủy thủ cổ đại dùng thước Astrolabe đo góc Mặt Trời hay Sao Bắc Đẩu như thế nào để biết vĩ độ?',
      ],
    },
  },
  {
    id: 'art-parthenon',
    categoryId: 'greece',
    difficulty: 'easy',
    accessionNumber: 'ACC. GR-ACR-432',
    artifactName: 'Đền Parthenon — Đỉnh Acropolis',
    imageId: 'PLATE-GR-PARTHENON',
    backdropImageId: 'BG-SEA-WAVE',
    visualClues:
      'Hàng cột đá cẩm thạch có rãnh dọc không đế chân (thức cột Doric), mái tam giác (pediment) từng gắn phù điêu điêu khắc, tọa lạc trên đồi đá vôi nhìn ra biển.',
    materialAndDimensions: 'Đá cẩm thạch Pentelic · Mặt bằng 69,5 m × 30,9 m · 46 cột ngoại vi',
    originOptions: [
      'Thành bang Athens · Hy Lạp cổ đại',
      'Mạc phủ Tokugawa · Nhật Bản',
      'Nhà Tần · Trung Hoa cổ đại',
      'Vương quốc Champa · Đông Nam Á',
    ],
    correctOriginIndex: 0,
    eraOptions: [
      'Thế kỷ V TCN (447 – 432 TCN)',
      'Thế kỷ XVII SCN (Thời Edo)',
      'Thế kỷ XX SCN (Thời hiện đại)',
      'Thiên niên kỷ III TCN',
    ],
    correctEraIndex: 0,
    purposeOptions: [
      'Đền thờ nữ thần bảo hộ Athena Parthenos và kho lưu trữ ngân khố Liên minh Delos',
      'Sân đấu giác đấu chứa 50.000 khán giả',
      'Đài quan sát hạm đội hơi nước thế kỷ XIX',
      'Lăng mộ ướp xác Pharaoh',
    ],
    correctPurposeIndex: 0,
    curatorBrief:
      'Kiệt tác của kiến trúc sư Ictinus, Callicrates và nhà điêu khắc Phidias dưới thời Pericles. Trong đền từng đặt tượng nữ thần Athena cao ~12 m làm bằng vàng và ngà voi.',
    deepDive: {
      whyCorrect:
        'Thức cột Doric (không đế chân, đầu cột đơn giản vững chãi) bằng đá cẩm thạch Pentelic trên đồi Acropolis là dấu ấn kinh điển nhất của Athens thế kỷ V TCN.',
      wrongOptionsContrast:
        'Sân đấu giác đấu là Colosseum (La Mã); lăng mộ ướp xác là Kim tự tháp (Ai Cập).',
      causalChain: {
        cause: 'Athens trở thành trung tâm văn hóa và lãnh đạo Liên minh Delos sau chiến thắng trước Ba Tư.',
        decisionOrTurningPoint:
          'Pericles đầu tư ngân khố tái thiết khu thánh địa Acropolis bằng công trình chuẩn mực chưa từng có.',
        longTermImpact:
          'Biểu tượng trường tồn của nền văn minh Hy Lạp và di sản kiến trúc toàn cầu.',
      },
      sources: ['UNESCO World Heritage Centre — Acropolis, Athens'],
      followUpSuggestions: [
        'Tại sao trong lịch sử, Đền Parthenon từng có thời gian trở thành nhà thờ, rồi thánh đường Hồi giáo và kho thuốc súng?',
      ],
    },
  },
  {
    id: 'art-colosseum',
    categoryId: 'rome',
    difficulty: 'medium',
    accessionNumber: 'ACC. RM-FLV-080',
    artifactName: 'Đấu trường Flavian (Colosseum)',
    imageId: 'PLATE-RM-COLOSSEUM',
    backdropImageId: 'BG-ANCIENT-CHARIOT',
    visualClues:
      'Cấu trúc hình bầu dục khổng lồ cao 4 tầng với hàng loạt vòm cuốn liên hoàn kết hợp 3 thức cột (Doric, Ionic, Corinthian) xếp chồng từ thấp lên cao, xây bằng đá travertine và bê tông.',
    materialAndDimensions: 'Đá travertine, đá tufa, gạch và bê tông pozzolana · Dài 189 m × Rộng 156 m × Cao 48 m',
    originOptions: [
      'Đế chế La Mã (Thành Rome, Ý)',
      'Ai Cập Cổ Vương quốc',
      'Hy Lạp thời Mycenae',
      'Nhật Bản thời Sengoku',
    ],
    correctOriginIndex: 0,
    eraOptions: [
      'Thế kỷ I SCN (72 – 80 SCN)',
      'Thế kỷ XV TCN',
      'Thế kỷ XVIII SCN',
      'Thế kỷ XIII SCN',
    ],
    correctEraIndex: 0,
    purposeOptions: [
      'Tổ chức lễ hội công cộng, đấu giác đấu và tái hiện lịch sử nhằm gắn kết dân chúng thủ đô',
      'Pháo đài phòng thủ ven biển chống Viking',
      'Cung điện hoàng gia của Tần Thủy Hoàng',
      'Chợ đầu mối tơ lụa giữa sa mạc Taklamakan',
    ],
    correctPurposeIndex: 0,
    curatorBrief:
      'Tên gốc là Amphitheatrum Flavium theo tên triều đại Flavian; tên "Colosseum" xuất hiện từ thời Trung cổ do nằm cạnh bức tượng đồng khổng lồ (Colossus) cao ~30 m.',
    deepDive: {
      whyCorrect:
        'Kết cấu 4 tầng vòm hình elip với 3 thức cột xếp tầng và hệ thống hầm ngầm (hypogeum) nâng hạ đạo cụ bằng ròng rọc là đỉnh cao kỹ thuật công cộng của Rome thế kỷ I SCN.',
      wrongOptionsContrast:
        'Người Viking xuất hiện muộn hơn 700 năm ở Bắc Âu; kiến trúc vòm bê tông này đặc trưng hoàn toàn cho Đế chế La Mã.',
      causalChain: {
        cause: 'Triều đại Flavian cần củng cố tính chính danh và xoa dịu lòng dân sau thời kỳ cai trị xa hoa của Nero.',
        decisionOrTurningPoint:
          'Rút cạn hồ nhân tạo tư nhân của Nero để dựng đấu trường công cộng mở cửa miễn phí cho công dân Rome.',
        longTermImpact:
          'Trở thành biểu tượng vĩnh cửu của thành Rome và kỹ thuật kiến trúc phương Tây.',
      },
      sources: ['Keith Hopkins & Mary Beard, "The Colosseum" (2005)'],
      followUpSuggestions: [
        'Hệ thống tầng hầm (Hypogeum) bên dưới sàn gỗ Colosseum vận hành thang máy ròng rọc như thế nào?',
      ],
    },
  },
  {
    id: 'art-aqueduct',
    categoryId: 'rome',
    difficulty: 'medium',
    accessionNumber: 'ACC. RM-AQU-019',
    artifactName: 'Cầu dẫn nước vòm đá La Mã (Aqueduct)',
    imageId: 'PLATE-RM-AQUEDUCT',
    backdropImageId: 'BG-DAWN-SKY',
    visualClues:
      'Dãy cầu vòm nhiều tầng bằng đá travertine ghép chính xác vắt qua thung lũng sâu; phía trên cùng có máng đá lợp kín dẫn dòng nước sạch liên tục theo độ dốc nhẹ.',
    materialAndDimensions: 'Đá travertine, vữa pozzolana chống thấm · Dài hàng chục km · Độ dốc ~0,2–0,5%',
    originOptions: [
      'Đế chế La Mã (kỹ thuật thủy lợi đô thị)',
      'Văn hóa Đông Sơn (Bắc Bộ Việt Nam)',
      'Thời Edo Nhật Bản',
      'Kỷ nguyên Phát kiến Bồ Đào Nha',
    ],
    correctOriginIndex: 0,
    eraOptions: [
      'Thế kỷ II TCN – Thế kỷ II SCN',
      'Thế kỷ XIX SCN',
      'Thế kỷ V TCN (Hy Lạp)',
      'Thiên niên kỷ IV TCN',
    ],
    correctEraIndex: 0,
    purposeOptions: [
      'Dẫn nước ngọt tự chảy bằng trọng lực từ suối núi về đô thị phục vụ sinh hoạt, nhà tắm và vệ sinh công cộng',
      'Đường ray cho tàu hỏa hơi nước chạy bằng than đá',
      'Tường thành ngăn kỵ binh du mục trên thảo nguyên',
      'Bến cảng neo đậu thuyền buồm Caravel vượt đại dương',
    ],
    correctPurposeIndex: 0,
    curatorBrief:
      'Thành Rome cổ đại sở hữu tới 11 tuyến cầu dẫn nước lớn, cung cấp hàng trăm nghìn mét khối nước sạch mỗi ngày chỉ bằng phép đo độ dốc trọng lực cực chuẩn.',
    deepDive: {
      whyCorrect:
        'Cấu trúc vòm đá nhiều tầng dùng để giữ máng nước trên đỉnh duy trì độ dốc thoai thoải đều đặn vượt qua thung lũng sâu mà không cần bất kỳ máy bơm cơ học nào.',
      wrongOptionsContrast:
        'Đường sắt hơi nước xuất hiện ở thế kỷ XIX; thuyền Caravel thuộc thế kỷ XV; tường chắn du mục là Vạn Lý Trường Thành ở Đông Á.',
      causalChain: {
        cause: 'Dân số các đô thị La Mã tăng nhanh vượt khả năng cung cấp nước giếng và sông tại chỗ.',
        decisionOrTurningPoint:
          'Kỹ sư quân sự và thủy lợi La Mã đo đạc độ cao bằng thước Chorobates và xây cầu vòm vượt thung lũng.',
        longTermImpact:
          'Đặt chuẩn mực cho kỹ thuật cấp thoát nước đô thị và kiến trúc cầu vòm châu Âu.',
      },
      sources: ['UNESCO World Heritage Centre — Pont du Gard & Segovia Aqueduct'],
      followUpSuggestions: [
        'Người La Mã dùng ống xi-phông ngược để đưa nước qua những thung lũng quá sâu như thế nào?',
      ],
    },
  },
  {
    id: 'art-edo-castle',
    categoryId: 'japan',
    difficulty: 'easy',
    accessionNumber: 'ACC. JP-EDO-1609',
    artifactName: 'Thiên thủ các Thành cổ phong kiến Nhật Bản',
    imageId: 'PLATE-JP-CASTLE',
    backdropImageId: 'BG-INK-CAVALRY',
    visualClues:
      'Tháp chính nhiều tầng mái ngói uốn cong thanh thoát phủ vữa trắng sáng, đặt trên nền đá dốc hình quạt cong ghép khít không dùng vữa ở phần móng.',
    materialAndDimensions: 'Gỗ bách Hinoki, vữa vôi trắng chống cháy, móng đá granite dốc cong · Cao ~46 m',
    originOptions: [
      'Nhật Bản thời Azuchi-Momoyama & Edo',
      'Ai Cập Cổ Vương quốc',
      'Đế chế La Mã phương Tây',
      'Thành bang Athens Hy Lạp',
    ],
    correctOriginIndex: 0,
    eraOptions: [
      'Cuối Thế kỷ XVI – Đầu Thế kỷ XVII',
      'Thế kỷ V TCN',
      'Thiên niên kỷ III TCN',
      'Thế kỷ XX',
    ],
    correctEraIndex: 0,
    purposeOptions: [
      'Trung tâm phòng thủ chiến lược chống động đất – hỏa công và biểu tượng quyền lực của lãnh chúa Daimyo',
      'Kim tự tháp lăng mộ của các Pharaoh',
      'Xưởng in chữ rời của Johannes Gutenberg',
      'Đấu trường giác đấu ven sông Tiber',
    ],
    correctPurposeIndex: 0,
    curatorBrief:
      'Khác với lâu đài đá châu Âu, thành cổ Nhật Bản kết hợp khung gỗ dẻo dai chịu rung chấn động đất cùng tường vữa trắng chống cháy và lối vào mê cung.',
    deepDive: {
      whyCorrect:
        'Móng đá cong hình quạt (ishigaki) giúp phân tán lực nén và chống trượt đất khi động đất, còn lớp vữa trắng dày bảo vệ kết cấu gỗ bên trong trước mũi tên lửa.',
      wrongOptionsContrast:
        'Lăng mộ Pharaoh là Ai Cập; xưởng in là Đức; đấu trường giác đấu là La Mã.',
      causalChain: {
        cause: 'Thời kỳ nội chiến Sengoku thúc đẩy nghệ thuật xây dựng thành trì thích nghi với thiên tai động đất và súng hỏa mai.',
        decisionOrTurningPoint:
          'Phát triển kết cấu cột gỗ trụ tâm chống rung và lớp vữa trắng chống hỏa công.',
        longTermImpact:
          'Trở thành kiệt tác kiến trúc gỗ – đá đặc sắc bậc nhất châu Á (tiêu biểu là thành Himeji).',
      },
      sources: ['UNESCO World Heritage Centre — Himeji-jo'],
      followUpSuggestions: [
        'Vì sao nền đá của các tòa thành Nhật Bản lại uốn cong vào trong thay vì dựng thẳng đứng?',
      ],
    },
  },
];
