import type { HistoricalLesson } from '../types/history';

export const HISTORICAL_LESSONS: HistoricalLesson[] = [
  {
    id: 'lesson-vn-dongson',
    categoryId: 'vietnam',
    title: 'Văn minh Đông Sơn và kiệt tác Trống đồng Ngọc Lũ',
    countryOrRegion: 'Việt Nam (Lưu vực sông Hồng – sông Mã)',
    civilization: 'Văn hóa Đông Sơn · Nhà nước Văn Lang – Âu Lạc',
    period: 'Thời đại Kim khí (Thế kỷ VII TCN – Thế kỷ I SCN)',
    century: 'TK VII TCN – TK I',
    difficulty: 'easy',
    estimatedMinutes: 6,
    heroImageId: 'PLATE-VN-DONGSON',
    backdropImageId: 'BG-DAWN-SKY',
    introduction:
      'Văn hóa Đông Sơn là đỉnh cao rực rỡ của thời đại đồ đồng và sơ kỳ đồ sắt tại Việt Nam, tạo dựng nền tảng bản sắc văn hóa dân tộc ngay từ thời kỳ dựng nước Văn Lang – Âu Lạc.',
    context:
      'Cư dân Việt cổ định cư dọc các vùng châu thổ màu mỡ sông Hồng, sông Mã, sông Cả đã phát triển nông nghiệp lúa nước kết hợp trị thủy. Nhu cầu liên kết cộng đồng chống lũ lụt và ngoại xâm thúc đẩy sự ra đời của tổ chức nhà nước sơ khai cùng kỹ nghệ luyện kim đồng thau đạt trình độ bậc thầy.',
    sections: [
      {
        heading: '01. Kỹ thuật đúc đồng tinh xảo và biểu tượng quyền lực',
        body: 'Trống đồng Ngọc Lũ (niên đại khoảng thế kỷ III – II TCN, phát hiện tại Hà Nam năm 1893) có đường kính mặt 79 cm, cao 63 cm, được đúc nguyên khối bằng khuôn hai mang phức tạp. Trống không chỉ là nhạc khí lễ hội mà còn là biểu tượng uy quyền của thủ lĩnh và vật thiêng cầu mưa thuận gió hòa.',
        imageId: 'PLATE-VN-DONGSON',
        keyTakeaway:
          'Mặt trống có ngôi sao 14 cánh ở trung tâm tượng trưng cho Mặt Trời, bao quanh bởi các vành hoa văn người hóa trang lông chim, nhà sàn mái cong và đàn chim Lạc bay ngược chiều kim đồng hồ.',
      },
      {
        heading: '02. Di sản nối dài đến tinh thần độc lập tự chủ',
        body: 'Từ nền tảng cộng đồng nông nghiệp – trị thủy Đông Sơn, ý thức cố kết dân tộc Việt Nam được tôi luyện suốt hơn hai thiên niên kỷ, tạo nên sức mạnh bền bỉ trong các cuộc kháng chiến bảo vệ độc lập từ chiến thắng Bạch Đằng thế kỷ X–XIII đến Điện Biên Phủ năm 1954.',
        imageId: 'PLATE-VN-BACHDANG',
        keyTakeaway:
          'Bản sắc văn hóa Đông Sơn là sợi dây lịch sử xuyên suốt giải thích vì sao dân tộc Việt Nam không bị đồng hóa sau hơn 1.000 năm Bắc thuộc.',
      },
    ],
    keyFigures: [
      { name: 'Các Vua Hùng', role: 'Thủ lĩnh tối cao sáng lập nước Văn Lang', years: 'Thời đại Hùng Vương' },
      { name: 'An Dương Vương (Thục Phán)', role: 'Vua nước Âu Lạc, xây dựng thành Cổ Loa', years: 'Thế kỷ III TCN' },
    ],
    milestones: [
      { year: 'TK VII TCN', event: 'Hình thành không gian văn hóa Đông Sơn ở Bắc Bộ và Bắc Trung Bộ.' },
      { year: 'TK III – II TCN', event: 'Chế tác Trống đồng Ngọc Lũ — Bảo vật Quốc gia Việt Nam.' },
      { year: '1924', event: 'Khai quật di chỉ làng Đông Sơn (Thanh Hóa), chính thức đặt tên nền văn hóa.' },
    ],
    outcomes:
      'Định hình nền văn minh lúa nước sông Hồng, hệ thống ngôn ngữ – phong tục Việt cổ và chuẩn mực nghệ thuật kim khí hàng đầu Đông Nam Á cổ đại.',
    significance:
      'Chứng minh nền văn minh bản địa Việt Nam phát triển độc lập, sâu rễ bền gốc từ trước thời kỳ Bắc thuộc.',
    historiographicalNote:
      'Giới khảo cổ học và sử học vẫn tiếp tục thảo luận về mốc niên đại khởi đầu chính xác của nhà nước Văn Lang (giữa truyền thuyết 2879 TCN và bằng chứng khảo cổ học thời đại đồ đồng khoảng thế kỷ VII TCN).',
    references: [
      { title: 'Văn hóa Đông Sơn ở Việt Nam', authorOrOrg: 'Hà Văn Tấn (chủ biên), NXB Khoa học Xã hội', year: '1994' },
      { title: 'Hồ sơ Bảo vật Quốc gia: Trống đồng Ngọc Lũ', authorOrOrg: 'Bảo tàng Lịch sử Quốc gia Việt Nam' },
    ],
  },
  {
    id: 'lesson-vn-dienbienphu',
    categoryId: 'vietnam',
    title: 'Chiến dịch Điện Biên Phủ 1954 và bước ngoặt "Đánh chắc, tiến chắc"',
    countryOrRegion: 'Việt Nam (Tây Bắc · Lòng chảo Mường Thanh)',
    civilization: 'Việt Nam Hiện đại',
    period: 'Kháng chiến chống thực dân Pháp (1945 – 1954)',
    century: 'Thế kỷ XX (1954)',
    difficulty: 'medium',
    estimatedMinutes: 8,
    heroImageId: 'BG-VN-DBP',
    backdropImageId: 'BG-VN-DBP',
    introduction:
      '56 ngày đêm "khoét núi, ngủ hầm, mưa dầm, cơm vắt" tại lòng chảo Điện Biên Phủ (13/3 – 7/5/1954) đã giáng đòn quyết định kết thúc ách thống trị thực dân Pháp tại Đông Dương và cổ vũ mạnh mẽ phong trào giải phóng dân tộc toàn cầu.',
    context:
      'Cuối năm 1953, thực dân Pháp triển khai Kế hoạch Navarre, xây dựng Điện Biên Phủ thành "pháo đài bất khả xâm phạm" gồm 49 cứ điểm chia làm 3 phân khu (Bắc, Trung tâm, Nam) với 16.200 quân tinh nhuệ, yểm trợ bởi pháo binh và cầu hàng không từ Hà Nội.',
    sections: [
      {
        heading: '01. Địa hình lòng chảo Mường Thanh và quyết định lịch sử ngày 26/1/1954',
        body: 'Ban đầu kế hoạch dự kiến "Đánh nhanh, giải quyết nhanh" trong 3 đêm 2 ngày. Tuy nhiên, khi kiểm tra thực địa, Đại tướng Võ Nguyên Giáp nhận thấy địch đã tăng cường công sự dày đặc, bộ đội ta chưa có kinh nghiệm đánh công kiên ban ngày trên địa hình trống trải. Ngày 26/1/1954, ông đưa ra "quyết định khó khăn nhất trong cuộc đời cầm quân": kéo pháo ra, chuyển sang "Đánh chắc, tiến chắc".',
        imageId: 'MAP-VN-DBP',
        keyTakeaway:
          'Chuyển sang "Đánh chắc, tiến chắc" giúp Quân đội Nhân dân Việt Nam đào hàng trăm km giao thông hào bao vây siết chặt, triệt tiêu ưu thế không quân và pháo binh của đối phương.',
      },
      {
        heading: '02. Ba đợt tiến công và lá cờ trên nóc hầm Đờ Cát',
        body: 'Đợt 1 (13–17/3/1954) tiêu diệt cửa ngõ Him Lam, Độc Lập, Bản Kéo. Đợt 2 (30/3–26/4/1954) đánh chiếm các cao điểm phía Đông như C1, D1, E1 và siết chặt sân bay Mường Thanh. Đợt 3 (1–7/5/1954) đánh sập đồi A1 bằng khối bộc phá gần 1 tấn; 17h30 ngày 7/5/1954, tướng De Castries cùng toàn bộ Bộ Tham mưu đầu hàng.',
        imageId: 'BG-VN-DBP',
        keyTakeaway:
          'Thắng lợi bắt nguồn từ sự kết hợp giữa nghệ thuật quân sự thiên tài và sức mạnh hậu cần nhân dân với hơn 260.000 dân công, hàng vạn xe đạp thồ vượt núi rừng Tây Bắc.',
      },
    ],
    keyFigures: [
      { name: 'Chủ tịch Hồ Chí Minh', role: 'Lãnh đạo tối cao, trao toàn quyền quyết định tại mặt trận cho Đại tướng Võ Nguyên Giáp', years: '1890 – 1969' },
      { name: 'Đại tướng Võ Nguyên Giáp', role: 'Tổng Tư lệnh, Chỉ huy trưởng Chiến dịch Điện Biên Phủ', years: '1911 – 2013' },
      { name: 'Tướng Christian de Castries', role: 'Chỉ huy Tập đoàn cứ điểm Điện Biên Phủ phía Pháp', years: '1902 – 1991' },
    ],
    milestones: [
      { year: '26/01/1954', event: 'Chuyển phương châm tác chiến từ "Đánh nhanh, thắng nhanh" sang "Đánh chắc, tiến chắc".' },
      { year: '13/03/1954', event: 'Nổ súng mở màn chiến dịch, hạ cứ điểm Him Lam.' },
      { year: '07/05/1954', event: '17h30, lá cờ Quyết chiến Quyết thắng tung bay trên nóc hầm Đờ Cát.' },
      { year: '21/07/1954', event: 'Ký kết Hiệp định Genève công nhận độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ Việt Nam.' },
    ],
    outcomes:
      'Buộc Pháp ký Hiệp định Genève, chấm dứt gần một thế kỷ đô hộ tại Đông Dương và giải phóng hoàn toàn miền Bắc Việt Nam.',
    significance:
      'Lần đầu tiên trong lịch sử cận – hiện đại, một nước thuộc địa nhỏ bé đánh bại đội quân viễn chinh nhà nghề của một cường quốc thực dân châu Âu trong trận quyết chiến chiến lược.',
    references: [
      { title: 'Điện Biên Phủ — Điểm hẹn lịch sử', authorOrOrg: 'Đại tướng Võ Nguyên Giáp, NXB Quân đội Nhân dân', year: '2000' },
      { title: 'Embers of War: The Fall of an Empire', authorOrOrg: 'Fredrik Logevall, Random House', year: '2012' },
    ],
  },
  {
    id: 'lesson-egypt-giza',
    categoryId: 'egypt',
    title: 'Kim tự tháp Giza và văn minh thủy lợi sông Nile',
    countryOrRegion: 'Ai Cập (Bắc Phi)',
    civilization: 'Ai Cập cổ đại · Cổ Vương quốc',
    period: 'Khoảng 3100 – 2181 TCN',
    century: 'Thiên niên kỷ III TCN',
    difficulty: 'easy',
    estimatedMinutes: 7,
    heroImageId: 'PLATE-EG-GIZA',
    backdropImageId: 'BG-DAWN-SKY',
    introduction:
      'Sử gia Hy Lạp Herodotus từng gọi Ai Cập là "món quà của sông Nile". Nhờ nhịp điệu ngập lụt đều đặn mang theo phù sa màu mỡ, cư dân Ai Cập cổ đại đã dựng nên một nền văn minh bền vững suốt hơn 3.000 năm.',
    context:
      'Khoảng năm 3100 TCN, vua Narmer (thường gắn với Menes) thống nhất Thượng Ai Cập và Hạ Ai Cập. Nền kinh tế nông nghiệp thặng dư cùng hệ thống quản trị tập trung cho phép các Pharaoh huy động nguồn lực khổng lồ vào mùa nước ngập (mùa Akhet) để xây dựng các công trình vĩnh cửu.',
    sections: [
      {
        heading: '01. Địa lý sông Nile: Mạch sống chia đôi Thượng – Hạ Ai Cập',
        body: 'Sông Nile chảy từ cao nguyên Đông Phi theo hướng Nam – Bắc đổ ra Địa Trung Hải. Vì vậy, "Thượng Ai Cập" nằm ở phía Nam (thượng nguồn, có Thebes) còn "Hạ Ai Cập" nằm ở phía Bắc (vùng châu thổ phì nhiêu gần Memphis và Giza). Nhịp lũ định kỳ thúc đẩy người Ai Cập sáng tạo lịch 365 ngày và hình học đo đạc ruộng đất.',
        imageId: 'MAP-EG-NILE',
        keyTakeaway:
          'Hiểu chiều chảy Nam → Bắc của sông Nile giúp lý giải cấu trúc chính trị, giao thông thuyền buồm và sự ra đời của toán học – thiên văn học Ai Cập.',
      },
      {
        heading: '02. Đại Kim tự tháp Khufu và bí ẩn lực lượng xây dựng',
        body: 'Đại Kim tự tháp của Pharaoh Khufu (khoảng 2560 TCN) được xếp từ khoảng 2,3 triệu khối đá vôi và đá granite, mỗi khối nặng trung bình 2,5 tấn, định hướng cực chuẩn theo 4 phương Đông – Tây – Nam – Bắc. Các khai quật làng thợ Heit el-Ghurab gần Giza cho thấy lực lượng xây dựng chủ yếu là thợ thủ công chuyên nghiệp và nông dân lao dịch theo mùa được trả lương bằng bánh mì, bia và thịt, không phải nô lệ bị xiềng xích như lầm tưởng phổ biến trước đây.',
        imageId: 'PLATE-EG-GIZA',
        keyTakeaway:
          'Khảo cổ học hiện đại bác bỏ giả thuyết cũ cho rằng Kim tự tháp do nô lệ xây dựng; đây là dự án nhà nước có tổ chức hậu cần và y tế bài bản.',
      },
    ],
    keyFigures: [
      { name: 'Pharaoh Khufu (Cheops)', role: 'Vị vua Triều đại thứ IV cho xây Đại Kim tự tháp Giza', years: 'Trị vì k. 2589–2566 TCN' },
      { name: 'Imhotep', role: 'Kiến trúc sư trưởng thời Djoser, cha đẻ Kim tự tháp bậc thang đầu tiên', years: 'Thế kỷ XXVII TCN' },
    ],
    milestones: [
      { year: 'k. 3100 TCN', event: 'Thống nhất Thượng và Hạ Ai Cập, mở đầu thời kỳ Vương triều Sớm.' },
      { year: 'k. 2670 TCN', event: 'Imhotep xây dựng Kim tự tháp bậc thang tại Saqqara.' },
      { year: 'k. 2560 TCN', event: 'Hoàn thiện Đại Kim tự tháp Khufu — cao 146,6 m (kỷ lục thế giới suốt 3.800 năm).' },
    ],
    outcomes:
      'Tạo dựng di sản kiến trúc, chữ tượng hình, y học và lịch pháp có sức ảnh hưởng sâu rộng sang thế giới Hy Lạp – La Mã.',
    significance:
      'Minh chứng cho khả năng tổ chức xã hội, kỹ thuật hình học và thiên văn chính xác của nhân loại cách đây hơn 4.500 năm.',
    historiographicalNote:
      'Các nhà Ai Cập học vẫn đang nghiên cứu cơ chế chính xác của hệ thống đường dốc (dốc thẳng, dốc xoắn ốc ngoài hay đường dốc xoắn trong) dùng để nâng các khối đá lên tầng cao nhất của Đại Kim tự tháp.',
    references: [
      { title: 'The Complete Pyramids', authorOrOrg: 'Mark Lehner, Thames & Hudson', year: '1997' },
      { title: 'Memphis and its Necropolis — World Heritage File', authorOrOrg: 'UNESCO World Heritage Centre' },
    ],
  },
  {
    id: 'lesson-greece-athens',
    categoryId: 'greece',
    title: 'Đền Parthenon và bình minh nền dân chủ Athens',
    countryOrRegion: 'Hy Lạp (Attica · Athens)',
    civilization: 'Hy Lạp cổ đại · Thời kỳ Cổ điển',
    period: 'Thế kỷ V TCN (490 – 404 TCN)',
    century: 'Thế kỷ V TCN',
    difficulty: 'medium',
    estimatedMinutes: 7,
    heroImageId: 'PLATE-GR-PARTHENON',
    backdropImageId: 'BG-SEA-WAVE',
    introduction:
      'Sau khi cùng các thành bang Hy Lạp đẩy lùi cuộc xâm lược của Đế quốc Ba Tư, Athens bước vào "Thời đại Hoàng kim của Pericles" — nơi nghệ thuật, triết học và mô hình dân chủ trực tiếp đầu tiên của nhân loại nở rộ.',
    context:
      'Địa hình nhiều núi non chia cắt và đường bờ biển khúc khuỷu khiến Hy Lạp cổ đại không hình thành một đế quốc thống nhất sớm mà phát triển hàng trăm thành bang độc lập (Polis), nổi bật là Athens (thương mại hàng hải, dân chủ) và Sparta (quân sự kỷ luật).',
    sections: [
      {
        heading: '01. Đền Parthenon — Tinh hoa hiệu chỉnh quang học',
        body: 'Được xây dựng từ năm 447 đến 432 TCN bởi hai kiến trúc sư Ictinus và Callicrates dưới sự tổng đạo diễn của nhà điêu khắc Phidias, đền Parthenon trông có vẻ hoàn toàn thẳng tắp nhưng thực tế hầu như không có đường thẳng tuyệt đối nào: nền đá hơi vồng lên ở giữa, các cột hơi nghiêng vào trong và phình nhẹ ở thân (entasis) để đánh lừa ảo giác thị giác của mắt người.',
        imageId: 'PLATE-GR-PARTHENON',
        keyTakeaway:
          'Kỹ thuật hiệu chỉnh quang học chứng tỏ người Hy Lạp kết hợp nhuần nhuyễn giữa toán học tỷ lệ vàng và thẩm mỹ thị giác.',
      },
      {
        heading: '02. Dân chủ trực tiếp và giới hạn lịch sử',
        body: 'Tại Đại hội Công dân (Ecclesia) và quảng trường Agora, mọi công dân nam trưởng thành của Athens có quyền trực tiếp thảo luận, bỏ phiếu ban hành luật và quyết định chiến tranh hay hòa bình. Tuy nhiên, cần nhìn nhận khách quan: phụ nữ, ngoại kiều (Metics) và lực lượng đông đảo nô lệ không được hưởng quyền công dân.',
        imageId: 'PLATE-GR-AGORA',
        keyTakeaway:
          'Dân chủ Athens đặt nền móng khái niệm "chủ quyền thuộc về công dân", đồng thời phản ánh rõ ranh giới giai cấp của xã hội chiếm hữu nô lệ cổ đại.',
      },
    ],
    keyFigures: [
      { name: 'Pericles', role: 'Chính khách, nhà hùng biện dẫn dắt Athens thời kỳ hoàng kim', years: '495 – 429 TCN' },
      { name: 'Socrates', role: 'Triết gia sáng lập phương pháp truy vấn biện chứng', years: '470 – 399 TCN' },
    ],
    milestones: [
      { year: '508 TCN', event: 'Cleisthenes tiến hành cải cách đặt nền móng dân chủ Athens.' },
      { year: '490 TCN', event: 'Chiến thắng Marathon trước đại quân Ba Tư.' },
      { year: '447 – 432 TCN', event: 'Xây dựng Đền Parthenon trên đỉnh Acropolis.' },
    ],
    outcomes:
      'Để lại hệ thống triết học phương Tây, kịch nghệ bi – hài kịch, nguyên lý kiến trúc cổ điển và khái niệm nền dân chủ.',
    significance:
      'Ảnh hưởng trực tiếp đến thời Phục Hưng châu Âu và cấu trúc thể chế chính trị hiện đại.',
    references: [
      { title: 'Lịch sử Chiến tranh Peloponnesus', authorOrOrg: 'Thucydides (thế kỷ V TCN)' },
      { title: 'The Parthenon', authorOrOrg: 'Mary Beard, Harvard University Press', year: '2003' },
    ],
  },
  {
    id: 'lesson-rome-empire',
    categoryId: 'rome',
    title: 'Đấu trường Colosseum và mạng lưới quyền lực Đế chế La Mã',
    countryOrRegion: 'Ý · Toàn lưu vực Địa Trung Hải',
    civilization: 'Đế chế La Mã',
    period: '27 TCN – 476 SCN',
    century: 'TK I TCN – TK V SCN',
    difficulty: 'medium',
    estimatedMinutes: 7,
    heroImageId: 'PLATE-RM-COLOSSEUM',
    backdropImageId: 'BG-ANCIENT-CHARIOT',
    introduction:
      'Từ một thị quốc nhỏ bên sông Tiber, La Mã đã vươn lên thành đế chế hùng mạnh nhất quanh Địa Trung Hải nhờ ba trụ cột: kỹ thuật xây dựng siêu việt, hệ thống Luật La Mã và năng lực đồng hóa – quản trị hành chính.',
    context:
      'Sau cái chết của Julius Caesar (44 TCN) và cuộc nội chiến kết thúc Cộng hòa, Octavianus trở thành Hoàng đế đầu tiên Augustus năm 27 TCN, mở ra gần 200 năm hòa bình tương đối gọi là "Pax Romana".',
    sections: [
      {
        heading: '01. Colosseum và cách mạng bê tông La Mã',
        body: 'Khởi công năm 72 SCN dưới thời Hoàng đế Vespasian và khánh thành năm 80 SCN dưới thời Titus, Đấu trường Colosseum có sức chứa hơn 50.000 khán giả với 80 cửa vòm (vomitoria) giúp toàn bộ đám đông thoát ra chỉ trong khoảng 10–15 phút. Bí quyết bền vững suốt hai thiên niên kỷ nằm ở bê tông trộn tro núi lửa (pozzolana) kết hợp kết cấu vòm cuốn chịu lực.',
        imageId: 'PLATE-RM-COLOSSEUM',
        keyTakeaway:
          'Chính sách "Bánh mì và Rạp xiếc" (Panem et Circenses) dùng các buổi diễn miễn phí tại Colosseum để ổn định tâm lý dân chúng thủ đô.',
      },
      {
        heading: '02. "Mare Nostrum" — Biển của chúng ta năm 117 SCN',
        body: 'Dưới thời Hoàng đế Trajan (117 SCN), Đế chế La Mã đạt diện tích cực đại khoảng 5 triệu km², bao bọc trọn Địa Trung Hải. Hơn 80.000 km đường lát đá thẳng tắp giúp quân đoàn cơ động nhanh, thương nhân giao thương an toàn và luật pháp La Mã lan tỏa khắp châu Âu.',
        imageId: 'MAP-RM-MEDITERRANEAN',
        keyTakeaway:
          'Câu nói "Mọi con đường đều dẫn tới thành Rome" bắt nguồn từ mạng lưới đường quân sự – thương mại chuẩn hóa của La Mã.',
      },
      {
        heading: '03. Cầu dẫn nước Aqueduct — Mạch sống đô thị La Mã',
        body: 'Để nuôi sống thủ đô hơn 1 triệu dân mà không cần máy bơm điện, các kỹ sư La Mã đã xây dựng hàng trăm kilômét cầu dẫn nước bằng đá theo độ dốc trọng lực chính xác tuyệt đối, cấp nước sạch cho đài phun, nhà tắm công cộng và hệ thống thoát nước đô thị.',
        imageId: 'PLATE-RM-AQUEDUCT',
        keyTakeaway:
          'Hạ tầng nước sạch và đường giao thông là nền tảng vật chất giúp các đô thị La Mã phồn thịnh suốt nhiều thế kỷ.',
      },
    ],
    keyFigures: [
      { name: 'Julius Caesar', role: 'Danh tướng, chính khách chinh phục xứ Gaul, cải cách lịch Julian', years: '100 – 44 TCN' },
      { name: 'Augustus (Octavianus)', role: 'Hoàng đế đầu tiên khai mở kỷ nguyên Pax Romana', years: '63 TCN – 14 SCN' },
    ],
    milestones: [
      { year: '27 TCN', event: 'Augustus thiết lập chế độ Nguyên thủ, mở đầu Đế chế La Mã.' },
      { year: '80 SCN', event: 'Khánh thành Đấu trường Colosseum tại Rome.' },
      { year: '117 SCN', event: 'Đế chế đạt cương vực cực đại dưới thời Trajan.' },
      { year: '476 SCN', event: 'Đế chế Tây La Mã sụp đổ, đánh dấu bước chuyển sang thời Trung cổ châu Âu.' },
    ],
    outcomes:
      'Định hình hệ thống Luật Dân sự hiện đại, bảng chữ cái Latinh, các ngôn ngữ Rô-man (Pháp, Ý, Tây Ban Nha...) và kỹ thuật đô thị.',
    significance:
      'Là cầu nối kế thừa di sản Hy Lạp cổ đại và truyền lại nền tảng pháp lý – kiến trúc cho toàn bộ phương Tây.',
    references: [
      { title: 'SPQR: A History of Ancient Rome', authorOrOrg: 'Mary Beard, Profile Books', year: '2015' },
      { title: 'Historic Centre of Rome', authorOrOrg: 'UNESCO World Heritage Centre' },
    ],
  },
  {
    id: 'lesson-china-silkroad',
    categoryId: 'china',
    title: 'Nhà Tần – Hán, chiến tranh cổ đại và Con đường Tơ lụa',
    countryOrRegion: 'Trung Quốc · Trung Á',
    civilization: 'Trung Hoa cổ đại',
    period: 'Thời Chiến Quốc – Nhà Hán (475 TCN – 220 SCN)',
    century: 'TK V TCN – TK III SCN',
    difficulty: 'medium',
    estimatedMinutes: 7,
    heroImageId: 'BG-CHINA-SIEGE',
    backdropImageId: 'BG-CHINA-SIEGE',
    introduction:
      'Từ cục diện phân tranh khốc liệt thời Chiến Quốc, nhà Tần thống nhất Trung Hoa năm 221 TCN, rồi nhà Hán mở ra thời đại giao lưu Đông – Tây huyền thoại mang tên Con đường Tơ lụa.',
    context:
      'Suốt hơn hai thế kỷ Chiến Quốc, bảy nước chư hầu không ngừng cải cách hành chính, luyện sắt, phát triển nỏ liên châu và xây dựng thành lũy quy mô lớn. Sự thống nhất giúp chuẩn hóa chữ viết, tiền tệ, đo lường và tạo tiền đề mở rộng giao thương sang Trung Á.',
    sections: [
      {
        heading: '01. Thành lũy, công thành và tư tưởng thống nhất',
        body: 'Chiến tranh thời Chiến Quốc đánh dấu sự thay đổi từ quý tộc đánh chiến xa sang đội quân bộ binh – kỵ binh hàng chục vạn người. Sau khi thống nhất năm 221 TCN, Tần Thủy Hoàng cho nối liền các đoạn tường thành phương Bắc thành Vạn Lý Trường Thành sơ khai để phòng thủ trước kỵ binh du mục Hung Nô.',
        imageId: 'BG-CHINA-SIEGE',
        keyTakeaway:
          'Cuộc cải cách Pháp gia của Thương Ưởng ở nước Tần đã chuyển hóa bộ máy nông nghiệp – quân sự thành cỗ máy thống nhất hiệu quả nhất thời bấy giờ.',
      },
      {
        heading: '02. Sứ mệnh Trương Khiên (138 TCN) và huyết mạch Á – Âu',
        body: 'Hán Vũ Đế cử sứ giả Trương Khiên đi về phía Tây tìm đồng minh chống Hung Nô. Dù bị giam giữ hơn 10 năm, ông mang về bản đồ chi tiết vùng Tây Vực (Trung Á), mở thông Con đường Tơ lụa từ Trường An tới Ba Tư và Địa Trung Hải. Không chỉ lụa, giấy và gia vị mà cả Phật giáo, thiên văn và giống cây trồng cũng được trao đổi hai chiều.',
        imageId: 'MAP-CN-SILKROAD',
        keyTakeaway:
          'Con đường Tơ lụa là mạng lưới nhiều nhánh trên bộ và trên biển, biến giao lưu văn hóa thành động lực phát triển của cả lục địa Á – Âu.',
      },
    ],
    keyFigures: [
      { name: 'Tần Thủy Hoàng (Doanh Chính)', role: 'Hoàng đế đầu tiên thống nhất Trung Hoa, chuẩn hóa văn tự & đo lường', years: '259 – 210 TCN' },
      { name: 'Trương Khiên', role: 'Nhà ngoại giao – thám hiểm thời Tây Hán mở thông Tây Vực', years: '164 – 114 TCN' },
      { name: 'Thái Luân', role: 'Viên quan thời Đông Hán hoàn thiện quy trình làm giấy năm 105 SCN', years: 'k. 50 – 121 SCN' },
    ],
    milestones: [
      { year: '221 TCN', event: 'Nhà Tần thống nhất Trung Hoa, chấm dứt thời Chiến Quốc.' },
      { year: '138 TCN', event: 'Trương Khiên xuất sứ Tây Vực, khai thông Con đường Tơ lụa.' },
      { year: '105 SCN', event: 'Thái Luân cải tiến kỹ thuật làm giấy từ vỏ cây, giẻ rách và lưới đánh cá.' },
    ],
    outcomes:
      'Kết nối thế giới Đông Á với Ấn Độ, Trung Đông và Đế chế La Mã; thúc đẩy sự lan truyền của kỹ thuật làm giấy, in ấn và la bàn.',
    significance:
      'Đặt nền móng mô hình nhà nước tập quyền Đông Á và hình thành tuyến toàn cầu hóa đầu tiên trong lịch sử nhân loại.',
    references: [
      { title: 'Sử ký (Shiji)', authorOrOrg: 'Tư Mã Thiên (thế kỷ I TCN)' },
      { title: 'The Silk Roads: A New History of the World', authorOrOrg: 'Peter Frankopan, Bloomsbury', year: '2015' },
    ],
  },
  {
    id: 'lesson-japan-edo',
    categoryId: 'japan',
    title: 'Thành cổ Samurai, hòa bình thời Edo và bước ngoặt Minh Trị',
    countryOrRegion: 'Nhật Bản (Đông Á)',
    civilization: 'Nhật Bản Phong kiến – Cận đại',
    period: '1603 – 1912',
    century: 'TK XVII – XX',
    difficulty: 'medium',
    estimatedMinutes: 6,
    heroImageId: 'PLATE-JP-CASTLE',
    backdropImageId: 'BG-INK-CAVALRY',
    introduction:
      'Sau hơn một thế kỷ nội chiến thời Chiến Quốc Nhật Bản (Sengoku), Tokugawa Ieyasu thiết lập Mạc phủ Edo (1603), mở ra hơn 260 năm hòa bình trước khi Nhật Bản thực hiện cuộc Minh Trị Duy Tân chấn động châu Á.',
    context:
      'Trận Sekigahara năm 1600 đưa Tokugawa Ieyasu lên đỉnh quyền lực. Để ngăn các lãnh chúa (Daimyo) nổi loạn, Mạc phủ áp dụng chính sách "Tham cần giao đại" (Sankin-kōtai — bắt lãnh chúa luân phiên cư trú tại Edo) và chính sách kiểm soát ngoại thương chặt chẽ (Sakoku).',
    sections: [
      {
        heading: '01. Kiến trúc thành cổ và tầng lớp võ sĩ Samurai',
        body: 'Các tòa thành như Himeji hay Matsumoto sở hữu nền đá dốc hình quạt (ishigaki) hấp thụ chấn động động đất, tường vữa trắng chống cháy và lối đi mê cung làm chậm quân công thành. Trong thời hòa bình Edo, Samurai dần chuyển vai trò từ chiến binh sang tầng lớp quan lại hành chính, học giả thấm nhuần tinh thần Võ sĩ đạo (Bushido).',
        imageId: 'PLATE-JP-CASTLE',
        keyTakeaway:
          'Sự ổn định kéo dài thời Edo thúc đẩy đô thị hóa mạnh mẽ, nâng tỷ lệ biết chữ ở Nhật Bản lên mức rất cao trước khi công nghiệp hóa.',
      },
      {
        heading: '02. Minh Trị Duy Tân (1868) — Cú bứt phá lịch sử',
        body: 'Khi hạm đội phương Tây xuất hiện buộc Nhật Bản mở cửa (1853–1854), thay vì đóng cửa bảo thủ, giới cải cách đã trao trả quyền lực về Thiên hoàng Minh Trị năm 1868, bãi bỏ chế độ phong kiến, cải cách giáo dục bắt buộc, xây dựng đường sắt và công nghiệp hiện đại.',
        imageId: 'BG-INK-CAVALRY',
        keyTakeaway:
          'Nhờ nền tảng giáo dục – quản trị sẵn có từ thời Edo kết hợp cải cách quyết liệt thời Minh Trị, Nhật Bản trở thành quốc gia châu Á đầu tiên công nghiệp hóa thành công và giữ vững độc lập.',
      },
    ],
    keyFigures: [
      { name: 'Tokugawa Ieyasu', role: 'Tướng quân sáng lập Mạc phủ Tokugawa (Edo)', years: '1543 – 1616' },
      { name: 'Thiên hoàng Minh Trị (Mutsuhito)', role: 'Biểu tượng công cuộc hiện đại hóa Nhật Bản', years: '1852 – 1912' },
    ],
    milestones: [
      { year: '1600', event: 'Trận Sekigahara quyết định cục diện thống nhất Nhật Bản.' },
      { year: '1603', event: 'Tokugawa Ieyasu lập Mạc phủ tại Edo (Tokyo ngày nay).' },
      { year: '1868', event: 'Khởi đầu cuộc Minh Trị Duy Tân, đưa Nhật Bản vào kỷ nguyên hiện đại.' },
    ],
    outcomes:
      'Giữ gìn bản sắc văn hóa truyền thống song song với việc xây dựng nền kinh tế công nghiệp – giáo dục hiện đại bậc nhất châu Á.',
    significance:
      'Là bài học điển hình trong lịch sử thế giới về năng lực thích ứng và cải cách chủ động trước thách thức thời đại.',
    references: [
      { title: 'A Modern History of Japan', authorOrOrg: 'Andrew Gordon, Oxford University Press', year: '2019' },
      { title: 'Himeji-jo — World Heritage File', authorOrOrg: 'UNESCO World Heritage Centre' },
    ],
  },
  {
    id: 'lesson-europe-inventions',
    categoryId: 'inventions',
    title: 'Máy in Gutenberg, Hàng hải đại dương và Cách mạng Tri thức',
    countryOrRegion: 'Châu Âu · Toàn cầu',
    civilization: 'Thời Phục Hưng & Kỷ nguyên Khám phá',
    period: 'Thế kỷ XV – XVIII',
    century: 'TK XV – XVIII',
    difficulty: 'easy',
    estimatedMinutes: 7,
    heroImageId: 'PLATE-INV-ARCHIVE',
    backdropImageId: 'BG-SEA-WAVE',
    introduction:
      'Giữa thế kỷ XV, sự hội tụ của kỹ thuật in chữ rời kim loại, la bàn hàng hải và thước đo thiên văn Astrolabe đã phá vỡ rào cản tri thức lẫn đại dương, mở ra thế giới hiện đại.',
    context:
      'Trước năm 1450, sách ở châu Âu phải chép tay tốn hàng tháng, chỉ giới quý tộc và tu viện mới tiếp cận được. Đồng thời, sau khi Constantinople thất thủ năm 1453 khiến tuyến buôn bán gia vị đường bộ trở nên đắt đỏ, các nước Tây Âu buộc phải tìm tuyến hàng hải mới tới châu Á.',
    sections: [
      {
        heading: '01. Ba phát minh làm thay đổi vận mệnh nhân loại',
        body: 'Johannes Gutenberg tại Mainz (Đức, khoảng 1450) kết hợp khuôn đúc chữ rời kim loại, mực dầu và máy ép nho để in hàng trăm bản sách với chi phí giảm hàng chục lần. Trong khi đó, la bàn từ tính (có nguồn gốc từ Trung Quốc truyền sang châu Âu) cùng thước Astrolabe (được các nhà thiên văn Hồi giáo hoàn thiện) giúp thủy thủ xác định phương hướng và vĩ độ giữa đại dương mịt mùng.',
        imageId: 'PLATE-INV-ARCHIVE',
        keyTakeaway:
          'Triết gia Francis Bacon từng nhận định: kỹ thuật in ấn, thuốc súng và la bàn là ba phát minh đã thay đổi diện mạo toàn bộ thế giới.',
      },
      {
        heading: '02. Kỷ nguyên Phát kiến Địa lý (1488 – 1522)',
        body: 'Từ Bồ Đào Nha và Tây Ban Nha, các đội thuyền Caravel kết hợp buồm vuông và buồm tam giác đã đưa Vasco da Gama vòng qua mũi Hảo Vọng tới Ấn Độ (1498), Christopher Columbus tới châu Mỹ (1492) và đoàn thám hiểm Magellan – Elcano đi vòng quanh Trái Đất đầu tiên (1519–1522).',
        imageId: 'PLATE-EU-CARAVEL',
        keyTakeaway:
          'Phát kiến Địa lý mở ra thương mại toàn cầu và trao đổi cây trồng (Trao đổi Columbus), nhưng đồng thời cũng khởi đầu thời kỳ thực dân hóa đầy biến động đối với các cư dân bản địa.',
      },
    ],
    keyFigures: [
      { name: 'Johannes Gutenberg', role: 'Nhà phát minh máy in chữ rời kim loại tại châu Âu', years: 'k. 1400 – 1468' },
      { name: 'Vasco da Gama', role: 'Nhà hàng hải Bồ Đào Nha mở đường biển tới Ấn Độ', years: 'k. 1469 – 1524' },
      { name: 'Ferdinand Magellan & Juan Sebastián Elcano', role: 'Chỉ huy chuyến hải trình đầu tiên vòng quanh Trái Đất', years: '1519 – 1522' },
    ],
    milestones: [
      { year: 'k. 1450', event: 'Gutenberg hoàn thiện máy in chữ rời kim loại tại Mainz.' },
      { year: '1492', event: 'Christopher Columbus vượt Đại Tây Dương tới vùng biển Caribe.' },
      { year: '1498', event: 'Vasco da Gama cập cảng Calicut (Ấn Độ) bằng đường biển.' },
      { year: '1522', event: 'Tàu Victoria do Elcano chỉ huy trở về Tây Ban Nha, hoàn tất vòng quanh thế giới.' },
    ],
    outcomes:
      'Khởi phát Cách mạng Khoa học, Cải cách Tôn giáo, sự ra đời của nền kinh tế toàn cầu và tiền đề cho Cách mạng Công nghiệp thế kỷ XVIII.',
    significance:
      'Minh chứng sống động rằng khoa học – kỹ thuật luôn là kết quả giao thoa trí tuệ giữa nhiều nền văn minh Á – Âu – Hồi giáo.',
    references: [
      { title: 'The Printing Press as an Agent of Change', authorOrOrg: 'Elizabeth L. Eisenstein, Cambridge University Press', year: '1979' },
      { title: 'Age of Discovery Cartography Collections', authorOrOrg: 'British Library' },
    ],
  },
  {
    id: 'lesson-wars-chariots-cavalry',
    categoryId: 'wars',
    title: 'Cách mạng quân sự cổ – trung đại: Từ Chiến xa đến Kỵ binh cơ động',
    countryOrRegion: 'Cận Đông · Địa Trung Hải · Đông Á',
    civilization: 'Lịch sử Quân sự Liên văn minh',
    period: 'Thiên niên kỷ II TCN – Thế kỷ XIV',
    century: 'TK XVII TCN – TK XIV',
    difficulty: 'hard',
    estimatedMinutes: 7,
    heroImageId: 'BG-ANCIENT-CHARIOT',
    backdropImageId: 'BG-ANCIENT-CHARIOT',
    introduction:
      'Trước khi thuốc súng xuất hiện, tốc độ và khả năng cơ động trên chiến trường đã hai lần tạo ra cuộc cách mạng lớn: sự ra đời của chiến xa bánh nan hoa ở thời đại đồ đồng và kỵ binh có bàn đạp yên ngựa thời trung đại.',
    context:
      'Trên những bình nguyên rộng lớn từ Lưỡng Hà, Ai Cập, Ấn Độ đến thảo nguyên Á – Âu, lực lượng nắm giữ lợi thế cơ động thường áp đảo bộ binh nặng chậm chạp nếu biết phối hợp địa hình và hậu cần.',
    sections: [
      {
        heading: '01. Chiến xa — "Xe tăng" của thời đại Đồ đồng',
        body: 'Khoảng thế kỷ XVIII – XIII TCN, phát minh bánh xe nan hoa nhẹ và cung phức hợp biến chiến xa 2 bánh kéo bởi ngựa thành vũ khí chiến lược tại Trận Kadesh (1274 TCN) giữa Ai Cập và Hittite — một trong những trận chiến xa lớn nhất lịch sử được ghi chép đầy đủ, kết thúc bằng Hòa ước thành văn cổ nhất thế giới còn lưu lại.',
        imageId: 'BG-ANCIENT-CHARIOT',
        keyTakeaway:
          'Chiến xa không chỉ là công cụ chiến tranh mà còn trực tiếp dẫn đến những nguyên tắc ngoại giao và hòa ước quốc tế đầu tiên.',
      },
      {
        heading: '02. Kỵ binh cơ động và chiến thuật "lấy yếu thắng mạnh"',
        body: 'Khi bàn đạp yên ngựa ra đời ở Đông Á và truyền khắp Á – Âu, kỵ sĩ có thể bắn cung hoặc cầm thương xung kích ổn định trên lưng ngựa. Tuy nhiên, lịch sử Đại Việt thế kỷ XIII chứng minh kỵ binh thiện chiến nhất (quân Nguyên – Mông) vẫn bị đánh bại khi đối phương dùng chiến lược "vườn không nhà trống", đánh vào hậu cần và thủy chiến trên sông Bạch Đằng (1288).',
        imageId: 'BG-INK-CAVALRY',
        keyTakeaway:
          'Không có vũ khí nào là bất khả chiến bại: địa lợi, hậu cần và ý chí toàn dân luôn là nhân tố quyết định thắng bại.',
      },
    ],
    keyFigures: [
      { name: 'Ramesses II', role: 'Pharaoh Ai Cập chỉ huy trận Kadesh và ký Hòa ước Ai Cập – Hittite', years: '1303 – 1213 TCN' },
      { name: 'Hưng Đạo Đại Vương Trần Quốc Tuấn', role: 'Quốc công Tiết chế lãnh đạo 3 lần đại phá quân Nguyên – Mông', years: '1228 – 1300' },
    ],
    milestones: [
      { year: '1274 TCN', event: 'Trận Kadesh giữa Ai Cập và Hittite; ký Hòa ước Kadesh năm 1259 TCN.' },
      { year: 'TK IV SCN', event: 'Phổ biến bàn đạp yên ngựa tại Đông Á, cách mạng hóa tác chiến kỵ binh.' },
      { year: '1288', event: 'Chiến thắng Bạch Đằng của quân dân nhà Trần trước thủy quân Nguyên – Mông.' },
    ],
    outcomes:
      'Định hình nghệ thuật quân sự cổ – trung đại và chứng minh vai trò của hậu cần, địa hình và tư duy chiến lược.',
    significance:
      'Giúp người học lịch sử hiểu sâu bản chất nhân quả của chiến tranh và trân trọng giá trị của ngoại giao, hòa bình.',
    references: [
      { title: 'Đại Việt Sử ký Toàn thư', authorOrOrg: 'Ngô Sĩ Liên và các sử thần triều Lê' },
      { title: 'Warfare in the Ancient World', authorOrOrg: 'Brian Campbell, Oxford University Press' },
    ],
  },
  {
    id: 'lesson-revolutions-industrial',
    categoryId: 'revolutions',
    title: 'Cách mạng Công nghiệp và bước chuyển xã hội hiện đại',
    countryOrRegion: 'Anh · Châu Âu · Bắc Mỹ',
    civilization: 'Thời đại Cách mạng Công nghiệp',
    period: '1760 – 1840',
    century: 'Thế kỷ XVIII – XIX',
    difficulty: 'medium',
    estimatedMinutes: 6,
    heroImageId: 'PLATE-REV-STEAM',
    backdropImageId: 'BG-DAWN-SKY',
    introduction:
      'Bắt đầu từ nước Anh vào nửa sau thế kỷ XVIII, Cách mạng Công nghiệp lần thứ nhất đã chuyển nền sản xuất thủ công sang cơ khí hóa chạy bằng động cơ hơi nước, thay đổi tận gốc đời sống nhân loại.',
    context:
      'Nước Anh hội tụ đủ điều kiện lịch sử hiếm có: nguồn than đá và quặng sắt dồi dào gần mặt đất, hệ thống kênh đào – cảng biển thuận lợi, luật bảo hộ bằng sáng chế khuyến khích đổi mới và nguồn vốn thương mại tích lũy.',
    sections: [
      {
        heading: '01. Từ máy kéo sợi đến động cơ hơi nước James Watt',
        body: 'Năm 1769–1784, kỹ sư người Scotland James Watt cải tiến máy hơi nước với bình ngưng tụ tách biệt và cơ chế chuyển động quay, giúp nhà máy không còn phụ thuộc vào dòng sông mà có thể đặt ở bất cứ đâu gần mỏ than hay đô thị. Tiếp đó, đầu máy xe lửa và tàu thủy hơi nước rút ngắn khoảng cách địa lý chưa từng có.',
        imageId: 'PLATE-INV-ARCHIVE',
        keyTakeaway:
          'Cải tiến bình ngưng của James Watt giảm tới 75% lượng than tiêu thụ so với máy Newcomen cũ, biến năng lượng nhiệt thành động lực công nghiệp đại trà.',
      },
      {
        heading: '02. Đô thị công xưởng, đường sắt và cải cách xã hội',
        body: 'Năng suất lao động tăng vọt và đô thị hóa bùng nổ quanh các tuyến đường sắt và nhà máy hơi nước, nhưng những thập kỷ đầu cũng kéo theo điều kiện làm việc khắc nghiệt, lao động trẻ em và ô nhiễm đô thị. Chính thực tế này đã thúc đẩy các đạo luật bảo vệ lao động, phổ cập giáo dục và phong trào công đoàn hiện đại.',
        imageId: 'PLATE-REV-STEAM',
        keyTakeaway:
          'Mọi cuộc cách mạng công nghệ vĩ đại đều đòi hỏi thể chế xã hội và giáo dục đổi mới song hành để đảm bảo tiến bộ nhân văn.',
      },
    ],
    keyFigures: [
      { name: 'James Watt', role: 'Kỹ sư cải tiến động cơ hơi nước tạo bước ngoặt công nghiệp', years: '1736 – 1819' },
      { name: 'George Stephenson', role: 'Cha đẻ ngành đường sắt hiện đại với đầu máy Rocket', years: '1781 – 1848' },
    ],
    milestones: [
      { year: '1764', event: 'James Hargreaves phát minh máy kéo sợi Jenny.' },
      { year: '1769', event: 'James Watt đăng ký sáng chế bình ngưng tách biệt cho động cơ hơi nước.' },
      { year: '1825', event: 'Khánh thành tuyến đường sắt công cộng Stockton – Darlington tại Anh.' },
    ],
    outcomes:
      'Đặt nền tảng cho nền kinh tế công nghiệp, giao thông cơ giới, đô thị hiện đại và chuỗi Cách mạng Công nghiệp 2.0, 3.0, 4.0 sau này.',
    significance:
      'Là bước ngoặt lớn nhất trong lịch sử kinh tế loài người kể từ cuộc Cách mạng Nông nghiệp thời đồ đá mới.',
    references: [
      { title: 'The Industrial Revolution: A Very Short Introduction', authorOrOrg: 'Robert C. Allen, Oxford University Press', year: '2017' },
    ],
  },
  {
    id: 'lesson-figures-leadership',
    categoryId: 'figures',
    title: 'Nghệ thuật lãnh đạo qua chân dung những danh nhân xoay chuyển lịch sử',
    countryOrRegion: 'Việt Nam · Hy Lạp · La Mã · Nhật Bản',
    civilization: 'Lịch sử So sánh Danh nhân',
    period: 'Cổ đại – Thế kỷ XX',
    century: 'Liên thế kỷ',
    difficulty: 'easy',
    estimatedMinutes: 6,
    heroImageId: 'BG-INK-CAVALRY',
    backdropImageId: 'BG-INK-CAVALRY',
    introduction:
      'Lịch sử được tạo nên bởi cộng đồng hàng triệu con người, nhưng vào những thời khắc sinh tử, tầm nhìn và bản lĩnh ra quyết định của các nhà lãnh đạo xuất chúng đã mở ra lối đi thay đổi cả một kỷ nguyên.',
    context:
      'So sánh những bước ngoặt ra quyết định của Trần Hưng Đạo (thế kỷ XIII), Pericles (thế kỷ V TCN), Tokugawa Ieyasu (thế kỷ XVII) và Đại tướng Võ Nguyên Giáp (1954) cho thấy điểm chung cốt lõi: dám đặt lợi ích lâu dài lên trên cái tôi cá nhân và biết đọc đúng bối cảnh thực tiễn.',
    sections: [
      {
        heading: '01. Trần Hưng Đạo và bài học "Khoan thư sức dân"',
        body: 'Trước ba lần xâm lược của đế chế Nguyên – Mông hùng mạnh nhất thế giới thế kỷ XIII, Trần Hưng Đạo chủ động gác lại hiềm khích gia tộc để củng cố khối đoàn kết triều đình, tổ chức Hội nghị Diên Hồng hỏi ý bô lão toàn quốc. Trước khi qua đời (1300), ông dặn vua Trần Anh Tông: "Khoan thư sức dân để làm kế sâu rễ bền gốc, đó là thượng sách giữ nước".',
        imageId: 'BG-INK-CAVALRY',
        keyTakeaway:
          'Sức mạnh bền vững nhất của quốc gia không nằm ở thành cao hào sâu mà ở lòng dân đồng thuận.',
      },
      {
        heading: '02. Bản lĩnh thay đổi kế hoạch khi thực địa thay đổi',
        body: 'Từ việc Võ Nguyên Giáp dám tạm dừng lệnh nổ súng chiều 26/1/1954 tại Điện Biên Phủ để đổi sang "Đánh chắc, tiến chắc", đến chiến lược kiên nhẫn chờ thời cơ suốt hàng chục năm của Tokugawa Ieyasu — lịch sử cho thấy dũng khí lớn nhất đôi khi là biết dừng lại đúng lúc để chọn con đường chắc thắng.',
        imageId: 'BG-VN-DBP',
        keyTakeaway:
          'Tư duy lịch sử giúp ta học cách phân tích điều kiện khách quan thay vì quyết định theo cảm tính.',
      },
    ],
    keyFigures: [
      { name: 'Trần Hưng Đạo', role: 'Nhà quân sự kiệt xuất thời Trần, tác giả Hịch tướng sĩ & Binh thư yếu lược', years: '1228 – 1300' },
      { name: 'Đại tướng Võ Nguyên Giáp', role: 'Người anh cả của Quân đội Nhân dân Việt Nam', years: '1911 – 2013' },
      { name: 'Tokugawa Ieyasu', role: 'Kiến trúc sư của nền hòa bình 260 năm thời Edo', years: '1543 – 1616' },
    ],
    milestones: [
      { year: '1284 – 1285', event: 'Hội nghị Diên Hồng biểu thị ý chí đồng lòng "Sát Thát" của quân dân nhà Trần.' },
      { year: '1603', event: 'Tokugawa Ieyasu thiết lập thể chế ổn định dài lâu tại Nhật Bản.' },
      { year: '1954', event: 'Quyết định "Đánh chắc, tiến chắc" làm nên chiến thắng Điện Biên Phủ.' },
    ],
    outcomes:
      'Truyền lại những nguyên lý lãnh đạo vượt thời đại: lắng nghe thực tiễn, trọng dân và giữ vững tầm nhìn chiến lược.',
    significance:
      'Biến các nhân vật lịch sử từ những cái tên khô khan thành người thầy sống động về tư duy phản biện và đạo đức công vụ.',
    references: [
      { title: 'Đại Việt Sử ký Toàn thư — Bản kỷ Toàn thư', authorOrOrg: 'NXB Khoa học Xã hội' },
      { title: 'Điện Biên Phủ — Điểm hẹn lịch sử', authorOrOrg: 'Võ Nguyên Giáp, NXB QĐND' },
    ],
  },
  {
    id: 'lesson-europe-renaissance',
    categoryId: 'europe',
    title: 'Phục Hưng châu Âu và cuộc tái sinh tư tưởng nhân văn',
    countryOrRegion: 'Ý (Florence, Venice, Rome) · Châu Âu',
    civilization: 'Châu Âu thời Phục Hưng',
    period: 'Thế kỷ XIV – XVI',
    century: 'TK XIV – XVI',
    difficulty: 'easy',
    estimatedMinutes: 6,
    heroImageId: 'PLATE-EU-FLORENCE',
    backdropImageId: 'BG-SEA-WAVE',
    introduction:
      'Khởi phát từ các thành bang thương mại giàu có ở miền Bắc nước Ý như Florence và Venice, phong trào Phục Hưng (Renaissance) đã khôi phục tinh thần duy lý Hy Lạp – La Mã và đặt con người vào trung tâm của nghệ thuật, khoa học.',
    context:
      'Nhờ giao thương thịnh vượng trên Địa Trung Hải, các gia tộc bảo trợ nghệ thuật (như dòng họ Medici ở Florence) cùng sự di cư của các học giả mang theo bản thảo cổ đại sau năm 1453 đã thổi bùng ngọn lửa sáng tạo chưa từng có.',
    sections: [
      {
        heading: '01. Chủ nghĩa Nhân văn và tinh thần "Con người toàn năng"',
        body: 'Khác với quan niệm khép kín trước đó, Chủ nghĩa Nhân văn Phục Hưng đề cao giá trị, trí tuệ và khả năng sáng tạo của con người. Leonardo da Vinci là biểu tượng tiêu biểu nhất: vừa là danh họa vẽ Mona Lisa, vừa nghiên cứu giải phẫu học, thủy lực và phác thảo máy bay, bánh răng cơ khí.',
        imageId: 'PLATE-EU-FLORENCE',
        keyTakeaway:
          'Sự kết hợp giữa quan sát thực nghiệm và nghệ thuật tạo nên cuộc cách mạng phương pháp luận khoa học hiện đại.',
      },
      {
        heading: '02. Từ Địa Trung Hải vươn ra Đại Tây Dương',
        body: 'Tri thức bản đồ học, thiên văn học và tài chính ngân hàng thời Phục Hưng trực tiếp tiếp sức cho các chuyến thám hiểm đại dương thế kỷ XV – XVI, dịch chuyển trung tâm thương mại từ Địa Trung Hải ra bờ Đại Tây Dương.',
        imageId: 'MAP-EU-DISCOVERY',
        keyTakeaway:
          'Phục Hưng và Phát kiến Địa lý là hai bánh răng song hành đưa châu Âu bước từ Trung cổ sang Cận đại.',
      },
    ],
    keyFigures: [
      { name: 'Leonardo da Vinci', role: 'Danh họa, nhà giải phẫu học và kỹ sư tiên phong thời Phục Hưng', years: '1452 – 1519' },
      { name: 'Galileo Galilei', role: 'Nhà thiên văn – vật lý đặt nền móng phương pháp thực nghiệm', years: '1564 – 1642' },
    ],
    milestones: [
      { year: 'TK XIV', event: 'Francesco Petrarca khởi xướng trào lưu Nhân văn tại Ý.' },
      { year: 'k. 1503', event: 'Leonardo da Vinci bắt đầu vẽ kiệt tác Mona Lisa.' },
      { year: '1609', event: 'Galileo hướng kính thiên văn cải tiến lên bầu trời, quan sát vệ tinh Sao Mộc.' },
    ],
    outcomes:
      'Mở đường cho Cách mạng Khoa học thế kỷ XVII và tư tưởng Khai sáng thế kỷ XVIII.',
    significance:
      'Khẳng định vai trò của tự do nghiên cứu, tư duy phản biện và giao lưu tri thức xuyên biên giới.',
    references: [
      { title: 'The Civilization of the Renaissance in Italy', authorOrOrg: 'Jacob Burckhardt', year: '1860' },
      { title: 'Renaissance Europe 1480–1520', authorOrOrg: 'J. R. Hale, Blackwell Publishing' },
    ],
  },
  {
    id: 'lesson-vn-1975',
    categoryId: 'vietnam',
    title: 'Đại thắng Mùa Xuân 1975 — Thu non sông về một mối',
    countryOrRegion: 'Việt Nam (Tây Nguyên · Huế – Đà Nẵng · Sài Gòn)',
    civilization: 'Việt Nam Hiện đại',
    period: 'Tháng 3 – 4/1975',
    century: 'Thế kỷ XX (1975)',
    difficulty: 'easy',
    estimatedMinutes: 5,
    heroImageId: 'ART-VN-1975',
    backdropImageId: 'BG-VN-DBP',
    introduction:
      'Mùa Xuân năm 1975, qua ba chiến dịch lớn liên tiếp (Tây Nguyên, Huế – Đà Nẵng và Chiến dịch Hồ Chí Minh), quân và dân Việt Nam đã giải phóng hoàn toàn miền Nam, thống nhất đất nước ngày 30/4/1975.',
    context:
      'Sau Hiệp định Paris 1973, tương quan lực lượng chuyển biến mạnh mẽ. Trước thời cơ chiến lược chín muồi đầu năm 1975, Trung ương quyết định rút ngắn kế hoạch giải phóng trong năm 1975 với phương châm "Thần tốc, táo bạo, bất ngờ, chắc thắng".',
    sections: [
      {
        heading: '01. Chiến dịch Hồ Chí Minh và thời khắc trưa 30/4/1975',
        body: 'Từ ngày 26/4/1975, năm cánh quân chủ lực đồng loạt tiến công vào Sài Gòn. Đến 11h30 ngày 30/4/1975, xe tăng tiến qua cổng Dinh Độc Lập, lá cờ cách mạng tung bay trên nóc dinh, hoàn thành trọn vẹn sự nghiệp giải phóng dân tộc.',
        imageId: 'ART-VN-1975',
        keyTakeaway:
          '30/4/1975 khép lại 30 năm chiến tranh vệ quốc, mở ra kỷ nguyên hòa bình và thống nhất toàn vẹn lãnh thổ Việt Nam.',
      },
      {
        heading: '02. Tiếp nối mạch nguồn hào khí giữ nước nghìn năm',
        body: 'Tinh thần độc lập tự cường từ chiến thắng Bạch Đằng thế kỷ XIII dưới ngọn cờ Trần Hưng Đạo đến Điện Biên Phủ 1954 và Đại thắng Mùa Xuân 1975 tạo thành sợi chỉ đỏ xuyên suốt lịch sử dân tộc.',
        imageId: 'ART-VN-TRANHUNGDAO',
        keyTakeaway:
          'Đoàn kết toàn dân và nắm bắt đúng thời cơ chiến lược là chìa khóa của mọi thắng lợi lớn trong lịch sử Việt Nam.',
      },
    ],
    keyFigures: [
      { name: 'Đại tướng Võ Nguyên Giáp', role: 'Ủy viên Bộ Chính trị, Bộ trưởng Quốc phòng chỉ đạo chiến dịch', years: '1911 – 2013' },
      { name: 'Đại tướng Văn Tiến Dũng', role: 'Tư lệnh Chiến dịch Hồ Chí Minh', years: '1917 – 2002' },
    ],
    milestones: [
      { year: '10/03/1975', event: 'Mở màn Chiến dịch Tây Nguyên bằng trận đánh then chốt Buôn Ma Thuột.' },
      { year: '26/04/1975', event: 'Năm cánh quân nổ súng mở màn Chiến dịch Hồ Chí Minh.' },
      { year: '30/04/1975', event: '11h30, giải phóng hoàn toàn Sài Gòn, thống nhất đất nước.' },
    ],
    outcomes: 'Chấm dứt chiến tranh, thống nhất hai miền Nam – Bắc và đưa cả nước bước vào thời kỳ hòa bình, dựng xây.',
    significance: 'Mốc son chói lọi hoàn thành khát vọng độc lập, tự do và thống nhất của dân tộc Việt Nam.',
    references: [
      { title: 'Đại thắng Mùa Xuân', authorOrOrg: 'Đại tướng Văn Tiến Dũng, NXB QĐND', year: '1976' },
    ],
  },
  {
    id: 'lesson-india-civilization',
    categoryId: 'china',
    title: 'Văn minh Sông Ấn – Sông Hằng và phát minh số 0 vĩ đại',
    countryOrRegion: 'Ấn Độ (Nam Á)',
    civilization: 'Văn minh Ấn Độ cổ – trung đại',
    period: '2500 TCN – Thế kỷ VII SCN',
    century: 'Cổ – Trung đại',
    difficulty: 'easy',
    estimatedMinutes: 5,
    heroImageId: 'ART-INDIA-GANGES',
    backdropImageId: 'BG-DAWN-SKY',
    introduction:
      'Bên lưu vực sông Ấn và sông Hằng linh thiêng, cư dân Ấn Độ cổ đại đã kiến tạo đô thị gạch nung quy hoạch bàn cờ từ 2500 TCN, khai sinh nhiều tôn giáo lớn và phát minh ra hệ 10 chữ số thập phân kèm số 0.',
    context:
      'Nhờ đất đai phù sa trù phú ở Bắc Ấn và vị trí trung tâm kết nối đường biển Ấn Độ Dương với Con đường Tơ lụa, Ấn Độ trở thành điểm giao thoa rực rỡ về tôn giáo, kiến trúc và khoa học tự nhiên.',
    sections: [
      {
        heading: '01. Dòng sông Hằng — Nơi hội tụ kiến trúc, triết học và tôn giáo',
        body: 'Từ Ấn Độ giáo đến sự ra đời của Phật giáo vào thế kỷ VI TCN, các trung tâm học thuật dọc lưu vực sông Hằng (như đại học cổ Nalanda) từng thu hút hàng nghìn học giả từ Trung Hoa, Đông Nam Á và Tây Á đến nghiên cứu.',
        imageId: 'ART-INDIA-GANGES',
        keyTakeaway:
          'Văn minh Ấn Độ lan tỏa sâu rộng sang Đông Nam Á qua hòa bình giao thương về chữ viết, kiến trúc đền tháp và tư tưởng.',
      },
      {
        heading: '02. Hệ chữ số 0–9 và cuộc cách mạng Toán học toàn cầu',
        body: 'Các nhà toán học Ấn Độ thời Gupta như Aryabhata và Brahmagupta đã chuẩn hóa ký hiệu số 0 và nguyên lý hệ thập phân theo vị trí — phát minh được thế giới Ả Rập tiếp nhận rồi truyền khắp toàn cầu.',
        imageId: 'ART-WORLD-MAP',
        keyTakeaway:
          'Không có ký hiệu số 0 của Ấn Độ cổ đại, khó có đại số hiện đại, tài chính hay khoa học máy tính ngày nay.',
      },
    ],
    keyFigures: [
      { name: 'Hoàng đế Ashoka (A Dục)', role: 'Vị vua thời Maurya đề cao khoan dung tôn giáo và truyền bá Phật giáo', years: '304 – 232 TCN' },
      { name: 'Aryabhata', role: 'Nhà thiên văn và toán học kiệt xuất thời Gupta', years: '476 – 550 SCN' },
    ],
    milestones: [
      { year: 'k. 2500 TCN', event: 'Phát triển rực rỡ văn minh Harappa – Mohenjo-daro ven sông Ấn.' },
      { year: 'TK V – VI SCN', event: 'Chuẩn hóa chữ số thập phân và số 0 trong toán học Ấn Độ.' },
    ],
    outcomes: 'Để lại hệ chữ số quốc tế, kho tàng sử thi Mahabharata – Ramayana, kiến trúc đền tháp và y học cổ truyền.',
    significance: 'Một trong bốn cái nôi văn minh lớn nhất phương Đông cổ đại còn ảnh hưởng sống động tới ngày nay.',
    references: [
      { title: 'The Wonder That Was India', authorOrOrg: 'A. L. Basham' },
    ],
  },
];
