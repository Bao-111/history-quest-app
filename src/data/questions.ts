import type { QuizQuestion } from '../types/history';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-vn-dbp-strategy',
    categoryId: 'vietnam',
    lessonId: 'lesson-vn-dienbienphu',
    difficulty: 'medium',
    eventTitle: 'Chiến dịch Điện Biên Phủ (1954)',
    era: 'Thế kỷ XX · 1954',
    question:
      'Quan sát bản đồ địa hình lòng chảo Mường Thanh: Vì sao ngày 26/1/1954, Đại tướng Võ Nguyên Giáp quyết định chuyển phương châm từ "Đánh nhanh, giải quyết nhanh" sang "Đánh chắc, tiến chắc"?',
    options: [
      'Do địch đã củng cố tập đoàn cứ điểm dày đặc 49 cứ điểm, bộ đội ta chưa đủ điều kiện đánh công kiên ban ngày trên địa hình trống trải',
      'Do quân Pháp đã chủ động rút toàn bộ pháo binh về Hà Nội ngay trước giờ nổ súng',
      'Do Hiệp định Genève đã được ký kết trước ngày 26/1/1954',
      'Do bộ đội Việt Nam muốn chờ mùa mưa kết thúc vào cuối năm 1955 mới tiến công',
    ],
    correctIndex: 0,
    imageId: 'MAP-VN-DBP',
    backdropImageId: 'BG-VN-DBP',
    relatedImageId: 'BG-VN-DBP',
    lifelines: {
      documentClue:
        'Tư liệu hồi ký "Điện Biên Phủ — Điểm hẹn lịch sử" ghi rõ: khi kiểm tra thực địa, địch không còn ở trạng thái "lâm thời phòng ngự" mà đã trở thành tập đoàn cứ điểm phòng ngự kiên cố bậc nhất Đông Dương.',
      chronologyGeoHint:
        'Địa bàn: Lòng chảo Mường Thanh rộng lớn ở Tây Bắc, xung quanh là núi cao; thời điểm: cuối tháng 1/1954 trước khi nổ súng đợt 1 (13/3/1954).',
    },
    shortExplanation:
      'Chuyển sang "Đánh chắc, tiến chắc" giúp ta tránh thương vong lớn khi đánh ồ ạt ban ngày, đào hệ thống hào bao vây siết chặt từng cứ điểm và vô hiệu hóa ưu thế hỏa lực – không quân của Pháp.',
    deepDive: {
      whyCorrect:
        'Nếu đánh nhanh trong 3 đêm 2 ngày vào cuối tháng 1/1954, bộ đội Việt Nam phải vượt qua cánh đồng Mường Thanh trống trải dưới hỏa lực pháo binh và máy bay ném bom dày đặc của Pháp khi chưa có hệ thống hào che chắn. Chuyển sang "Đánh chắc, tiến chắc" biến nhược điểm của Pháp (bị cô lập hoàn toàn giữa núi rừng, chỉ sống bằng cầu hàng không) thành tử huyệt.',
      wrongOptionsContrast:
        'Pháp không hề rút pháo (trái lại còn tự tin hỏa lực mạnh đến mức viên chỉ huy pháo binh Piroth tuyên bố sẽ khóa họng pháo Việt Minh); Hiệp định Genève chỉ họp từ tháng 5 và ký ngày 21/7/1954 sau chiến thắng; chiến dịch kết thúc ngay ngày 7/5/1954.',
      causalChain: {
        cause: 'Pháp xây xong 49 cứ điểm liên hoàn với yểm trợ không quân – pháo binh mạnh tại lòng chảo Mường Thanh.',
        decisionOrTurningPoint:
          '26/1/1954: Đại tướng Võ Nguyên Giáp lệnh kéo pháo ra, chuyển sang bao vây đánh lấn bằng hàng trăm km giao thông hào.',
        longTermImpact:
          'Làm nên chiến thắng 7/5/1954, buộc Pháp ký Hiệp định Genève chấm dứt chiến tranh xâm lược Đông Dương.',
      },
      historiographicalDebate:
        'Các nhà sử học quân sự quốc tế (như Bernard Fall, Fredrik Logevall) đều đánh giá quyết định ngày 26/1/1954 là một trong những quyết định táo bạo và chính xác nhất lịch sử quân sự thế kỷ XX.',
      sources: [
        'Võ Nguyên Giáp, "Điện Biên Phủ — Điểm hẹn lịch sử", NXB QĐND (2000)',
        'Bảo tàng Chiến thắng Lịch sử Điện Biên Phủ — Hồ sơ chiến dịch 1954',
      ],
      followUpSuggestions: [
        'Nếu ngày 26/1/1954 vẫn giữ phương án "Đánh nhanh, thắng nhanh" thì điều gì có thể xảy ra?',
        'Vì sao Pháp lại chọn lòng chảo Điện Biên Phủ dù nơi đó bị núi cao bao quanh?',
        'Hệ thống xe đạp thồ và hậu cần đã đóng vai trò quyết định như thế nào?',
      ],
    },
  },
  {
    id: 'q-vn-dongson-drum',
    categoryId: 'vietnam',
    lessonId: 'lesson-vn-dongson',
    difficulty: 'easy',
    eventTitle: 'Kiệt tác Kim khí Cổ đại Việt Nam',
    era: 'TK III – II TCN',
    question:
      'Quan sát hiện vật cổ trên bàn trưng bày: Ngôi sao nhiều cánh ở trung tâm và vòng chim Lạc bay xung quanh phản ánh đặc trưng văn hóa nào của cư dân Việt cổ?',
    options: [
      'Tín ngưỡng sùng bái Mặt Trời gắn với nông nghiệp lúa nước và kỹ thuật đúc đồng bậc thầy thời Đông Sơn',
      'Ảnh hưởng trực tiếp từ nghệ thuật điêu khắc đá cẩm thạch của Hy Lạp cổ đại',
      'Vũ khí phòng thủ được dùng thay cho khiên sắt trong thời nhà Nguyễn thế kỷ XIX',
      'Bản đồ hàng hải vượt Đại Tây Dương của người Bồ Đào Nha thế kỷ XV',
    ],
    correctIndex: 0,
    imageId: 'PLATE-VN-DONGSON',
    backdropImageId: 'BG-DAWN-SKY',
    relatedImageId: 'PLATE-VN-BACHDANG',
    lifelines: {
      documentClue:
        'Cư dân trồng lúa nước vùng nhiệt đới phụ thuộc trực tiếp vào ánh sáng Mặt Trời và chu kỳ mưa nắng; trống đồng vừa là nhạc khí nghi lễ cầu mùa vừa là biểu tượng quyền lực thủ lĩnh.',
      chronologyGeoHint:
        'Niên đại khoảng thế kỷ III – II TCN, lưu vực sông Hồng – sông Mã, thời đại Văn Lang – Âu Lạc.',
    },
    shortExplanation:
      'Ngôi sao 14 cánh ở tâm mặt trống tượng trưng cho Mặt Trời — nguồn sống của cư dân nông nghiệp lúa nước Đông Sơn — cùng kỹ nghệ đúc đồng bản địa đạt trình độ bậc thầy.',
    deepDive: {
      whyCorrect:
        'Đối với nền văn minh nông nghiệp lúa nước sơ khai, ánh sáng Mặt Trời và nguồn nước quyết định trực tiếp mùa màng. Việc khắc hình Mặt Trời 14 tia ở trung tâm, bao quanh bởi sinh hoạt giã gạo, chèo thuyền, nhà sàn mái cong và đàn chim Lạc cho thấy thế giới quan hài hòa giữa con người và tự nhiên của người Việt cổ.',
      wrongOptionsContrast:
        'Trống đồng Đông Sơn hình thành hoàn toàn bản địa ở Đông Nam Á trước khi có giao lưu trực tiếp với Địa Trung Hải hay châu Âu cận đại; trống cũng không phải vũ khí sắt thời nhà Nguyễn.',
      causalChain: {
        cause: 'Cư dân sông Hồng định cư trồng lúa nước và làm chủ kỹ thuật luyện kim hợp kim đồng – thiếc – chì.',
        decisionOrTurningPoint:
          'Sáng tạo hệ thống trống đồng quy mô lớn để hiệu triệu cộng đồng trong lễ hội, nghi lễ cầu mùa và chiến trận.',
        longTermImpact:
          'Trở thành biểu tượng bản sắc văn hóa Việt Nam bền vững suốt hơn 2.000 năm lịch sử.',
      },
      sources: [
        'Bảo tàng Lịch sử Quốc gia Việt Nam — Hồ sơ Bảo vật Quốc gia Trống đồng Ngọc Lũ',
        'Hà Văn Tấn (chủ biên), "Văn hóa Đông Sơn ở Việt Nam"',
      ],
      followUpSuggestions: [
        'Vì sao người Đông Sơn có thể đúc được chiếc trống mỏng đều và hoa văn sắc nét như vậy khi chưa có máy móc hiện đại?',
        'Vì sao đàn chim Lạc trên mặt trống lại bay ngược chiều kim đồng hồ?',
      ],
    },
  },
  {
    id: 'q-vn-dbp-flag',
    categoryId: 'vietnam',
    lessonId: 'lesson-vn-dienbienphu',
    difficulty: 'easy',
    eventTitle: 'Toàn thắng Điện Biên Phủ',
    era: '7/5/1954',
    question:
      'Bức tranh tái hiện khoảnh khắc lịch sử các chiến sĩ phất cao lá cờ trên nóc hầm chỉ huy Tập đoàn cứ điểm Điện Biên Phủ vào chiều 7/5/1954. Sự kiện này trực tiếp dẫn tới kết quả ngoại giao nào ngay sau đó?',
    options: [
      'Mở đường ký kết Hiệp định Genève (21/7/1954), chấm dứt ách thống trị thực dân Pháp tại Đông Dương',
      'Ký kết Hiệp ước Versailles kết thúc Chiến tranh Thế giới thứ nhất',
      'Thành lập Hội Quốc Liên tại châu Âu',
      'Mở đầu cuộc Cách mạng Công nghiệp lần thứ nhất tại Đông Nam Á',
    ],
    correctIndex: 0,
    imageId: 'BG-VN-DBP',
    backdropImageId: 'BG-VN-DBP',
    relatedImageId: 'MAP-VN-DBP',
    lifelines: {
      documentClue:
        'Chỉ đúng một ngày sau chiến thắng Điện Biên Phủ (8/5/1954), Hội nghị quốc tế về lập lại hòa bình ở Đông Dương chính thức bước vào phiên thảo luận vấn đề Đông Dương tại Thụy Sĩ.',
      chronologyGeoHint:
        'Thời điểm: Mùa hè năm 1954; địa điểm hội nghị ngoại giao: Thành phố Genève, Thụy Sĩ.',
    },
    shortExplanation:
      'Chiến thắng ngày 7/5/1954 làm sụp đổ ý chí tiếp tục chiến tranh của thực dân Pháp, tạo ưu thế quyết định tại bàn đàm phán dẫn tới Hiệp định Genève (21/7/1954).',
    deepDive: {
      whyCorrect:
        'Trên bàn ngoại giao, tương quan lực lượng thực tế trên chiến trường là nhân tố quyết định. Trước 7/5/1954, phía Pháp vẫn hy vọng giữ được ưu thế quân sự để ép điều kiện tại Genève. Việc toàn bộ Tập đoàn cứ điểm Điện Biên Phủ thất thủ ngay trước ngày khai mạc phiên bàn về Đông Dương (8/5/1954) đã buộc các cường quốc phải công nhận độc lập, chủ quyền và toàn vẹn lãnh thổ của Việt Nam, Lào, Campuchia.',
      wrongOptionsContrast:
        'Hiệp ước Versailles và Hội Quốc Liên diễn ra năm 1919 sau Thế chiến I; Cách mạng Công nghiệp lần thứ nhất bắt đầu ở Anh cuối thế kỷ XVIII.',
      causalChain: {
        cause: 'Quân đội Nhân dân Việt Nam tiêu diệt hoàn toàn tập đoàn cứ điểm mạnh nhất của Pháp tại Đông Dương ngày 7/5/1954.',
        decisionOrTurningPoint:
          '8/5/1954: Hội nghị Genève bước vào đàm phán Đông Dương trong thế chủ động thuộc về phái đoàn Việt Nam Dân chủ Cộng hòa.',
        longTermImpact:
          'Hiệp định Genève 21/7/1954 giải phóng hoàn toàn miền Bắc và tạo làn sóng giải phóng dân tộc khắp châu Phi, châu Á.',
      },
      sources: [
        'Văn kiện Hội nghị Genève về Đông Dương (1954)',
        'Fredrik Logevall, "Embers of War", Random House (2012)',
      ],
      followUpSuggestions: [
        'Vì sao Hiệp định Genève lại quy định vĩ tuyến 17 chỉ là giới tuyến quân sự tạm thời?',
        'Chiến thắng Điện Biên Phủ đã ảnh hưởng thế nào tới các thuộc địa của Pháp ở châu Phi như Algeria?',
      ],
    },
  },
  {
    id: 'q-vn-bachdang-tides',
    categoryId: 'vietnam',
    lessonId: 'lesson-vn-dongson',
    difficulty: 'medium',
    eventTitle: 'Thủy chiến trên sông Bạch Đằng',
    era: 'Nhà Trần · Năm 1288',
    question:
      'Quan sát bức tranh thủy chiến trên cửa sông vùng núi đá vôi: Yếu tố tự nhiên nào đã được quân dân Đại Việt tính toán chuẩn xác để biến trận địa cọc ngầm thành cái bẫy hủy diệt hạm đội địch?',
    options: [
      'Quy luật thủy triều lên xuống mạnh — dụ thuyền địch tiến vào lúc nước lớn che kín cọc rồi phản công khi triều rút đột ngột',
      'Hiện tượng đóng băng hoàn toàn mặt sông vào mùa hè để bộ binh chạy bộ ra đánh thuyền',
      'Sóng thần từ giữa Thái Bình Dương ập thẳng vào kinh thành Thăng Long',
      'Nước sông đổi chiều chảy từ biển Đông ngược lên thượng nguồn suốt cả năm',
    ],
    correctIndex: 0,
    imageId: 'PLATE-VN-BACHDANG',
    backdropImageId: 'BG-SEA-WAVE',
    relatedImageId: 'BG-INK-CAVALRY',
    lifelines: {
      documentClue:
        'Trần Hưng Đạo cho đóng cọc gỗ lim bịt đầu sắt ở các cửa lạch sâu: ban sáng nước dâng cao che khuất đầu cọc để nhử hạm đội Ô Mã Nhi đi qua dễ dàng.',
      chronologyGeoHint:
        'Ngày 9/4/1288 tại cửa sông Bạch Đằng (Quảng Ninh – Hải Phòng), nơi biên độ nước lên xuống giữa lúc triều cường và triều kiệt chênh lệch tới 2–3 mét.',
    },
    shortExplanation:
      'Quân dân nhà Trần lợi dụng biên độ thủy triều lớn ở cửa sông Bạch Đằng: giấu cọc dưới nước khi triều lên để nhử địch, rồi tổng phản công khi triều rút khiến thuyền giặc va vào cọc vỡ đắm.',
    deepDive: {
      whyCorrect:
        'Sự thiên tài của trận Bạch Đằng (cả năm 938 lẫn năm 1288) nằm ở việc biến nhịp điệu thiên nhiên thành vũ khí: đội thuyền nhẹ Đại Việt giả thua dụ chiến thuyền đáy sâu nặng nề của địch vượt qua bãi cọc vào đúng thời điểm thủy triều bắt đầu rút nhanh. Khi nước hạ, các mũi cọc nhọn trồi lên xé toạc đáy thuyền và khóa chặt đường thoát ra biển.',
      wrongOptionsContrast:
        'Sông Bạch Đằng thuộc vùng nhiệt đới ẩm nên không bao giờ đóng băng; chiến thắng dựa trên nhịp thủy triều nhật triều đều đặn chứ không phải sóng thần.',
      causalChain: {
        cause: 'Thủy quân Ô Mã Nhi rút chạy ra biển sau khi mất nguồn lương thực tại Vân Đồn.',
        decisionOrTurningPoint:
          'Bố trí trận địa cọc ngầm dọc sông Đá Bạc – Bạch Đằng và canh đúng giờ triều rút để khóa đầu – đánh hậu.',
        longTermImpact:
          'Bắt sống Ô Mã Nhi, đập tan hoàn toàn mưu đồ xâm lược Đại Việt lần thứ 3 của đế chế Nguyên – Mông.',
      },
      sources: [
        'Ngô Sĩ Liên, "Đại Việt Sử ký Toàn thư — Kỷ nhà Trần"',
        'Bảo tàng Lịch sử Quân sự Việt Nam',
      ],
      followUpSuggestions: [
        'Trận Bạch Đằng năm 1288 kế thừa và mở rộng quy mô thế nào so với trận Bạch Đằng năm 938 của Ngô Quyền?',
      ],
    },
  },
  {
    id: 'q-eg-giza-builders',
    categoryId: 'egypt',
    lessonId: 'lesson-egypt-giza',
    difficulty: 'medium',
    eventTitle: 'Quần thể Kim tự tháp Giza',
    era: 'Cổ Vương quốc · k. 2560 TCN',
    question:
      'Dựa trên các bằng chứng khảo cổ học hiện đại tại cao nguyên Giza, lực lượng chính đã xây dựng Đại Kim tự tháp Khufu là ai và vì sao họ có thể tham gia xây dựng quy mô lớn như vậy?',
    options: [
      'Đội ngũ thợ thủ công chuyên nghiệp và nông dân lao dịch theo mùa nước ngập sông Nile, được nhà nước cấp lương thực và nơi ở',
      'Hoàn toàn là tù binh La Mã bị bắt sau chiến tranh Punic',
      'Lực lượng lính đánh thuê Hy Lạp được Alexander Đại đế phái sang',
      'Các thương nhân dọc Con đường Tơ lụa tình nguyện đóng góp',
    ],
    correctIndex: 0,
    imageId: 'PLATE-EG-GIZA',
    backdropImageId: 'BG-DAWN-SKY',
    relatedImageId: 'MAP-EG-NILE',
    lifelines: {
      documentClue:
        'Khai quật tại khu làng thợ Heit el-Ghurab gần Giza phát hiện lò bánh mì công suất lớn, xương gia súc giàu đạm và nghĩa trang danh dự cho công nhân — chứng tỏ họ là lao động tự do có tổ chức.',
      chronologyGeoHint:
        'Thời điểm: khoảng 2560 TCN (trước Đế chế La Mã và Alexander Đại đế hơn 2.000 năm!).',
    },
    shortExplanation:
      'Khảo cổ học chứng minh Kim tự tháp được xây bởi thợ lành nghề kết hợp nông dân Ai Cập vào mùa nước sông Nile dâng ngập ruộng (mùa Akhet), được nuôi dưỡng đầy đủ.',
    deepDive: {
      whyCorrect:
        'Mỗi năm sông Nile dâng ngập cánh đồng từ tháng 7 đến tháng 10 (mùa Akhet), khiến nông dân tạm thời không thể canh tác nhưng lại rất thuận lợi để chở đá nặng bằng sà lan sát cao nguyên Giza. Nhà nước Pharaoh tận dụng chính khoảng thời gian nông nhàn này để huy động nhân lực có tổ chức, vừa tạo việc làm, vừa củng cố niềm tin tôn giáo và quyền lực trung ương.',
      wrongOptionsContrast:
        'Chiến tranh Punic (TK III–II TCN), Alexander Đại đế (332 TCN) và Con đường Tơ lụa (TK II TCN) đều diễn ra sau khi Đại Kim tự tháp Khufu hoàn thành tới hơn hai thiên niên kỷ.',
      causalChain: {
        cause: 'Mùa lũ sông Nile định kỳ tạo ra 3–4 tháng nông nhàn mỗi năm cùng đường thủy chở đá thuận tiện.',
        decisionOrTurningPoint:
          'Triều đại thứ IV tổ chức hệ thống hậu cần nhà nước, làng thợ và đội ngũ kiến trúc sư chuyên trách.',
        longTermImpact:
          'Dựng nên kỳ quan tồn tại hơn 4.500 năm — công trình duy nhất trong Bảy Kỳ quan Thế giới Cổ đại còn đứng vững.',
      },
      historiographicalDebate:
        'Truyền thuyết "100.000 nô lệ xây Kim tự tháp" xuất phát từ ghi chép muộn của sử gia Herodotus (thế kỷ V TCN, tức 2.000 năm sau khi công trình hoàn tất) và hiện đã được khảo cổ học hiện đại điều chỉnh.',
      sources: [
        'Mark Lehner & Zahi Hawass, "Giza and the Pyramids", Thames & Hudson (2017)',
      ],
      followUpSuggestions: [
        'Làm thế nào người Ai Cập cổ đại căn chỉnh 4 cạnh Kim tự tháp Khufu đúng hướng Đông – Tây – Nam – Bắc gần như tuyệt đối?',
        'Bên trong Đại Kim tự tháp Khufu thực sự chứa gì khi các nhà khảo cổ bước vào?',
      ],
    },
  },
  {
    id: 'q-eg-nile-map',
    categoryId: 'egypt',
    lessonId: 'lesson-egypt-giza',
    difficulty: 'easy',
    eventTitle: 'Địa lý Vương quốc Sông Nile',
    era: 'Ai Cập cổ đại',
    question:
      'Quan sát lược đồ dòng chảy sông Nile: Vì sao vùng đất phía Nam Ai Cập cổ đại được gọi là "Thượng Ai Cập", trong khi miền Bắc ven Địa Trung Hải lại gọi là "Hạ Ai Cập"?',
    options: [
      'Vì dòng sông bắt nguồn từ cao nguyên phía Nam đổ xuôi về vùng trũng ven biển phía Bắc theo độ dốc địa hình',
      'Vì người Ai Cập cổ đại luôn vẽ bản đồ quay ngược hướng Đông lên trên',
      'Vì Hạ Ai Cập nằm trên đỉnh núi cao nhất của dãy Alps châu Âu',
      'Vì tên gọi được đặt ngẫu nhiên theo thứ tự các vị Pharaoh lên ngôi',
    ],
    correctIndex: 0,
    imageId: 'MAP-EG-NILE',
    backdropImageId: 'BG-DAWN-SKY',
    relatedImageId: 'PLATE-EG-GIZA',
    lifelines: {
      documentClue:
        'Hãy chú ý mũi tên dòng chảy trên bản đồ: "Thượng" là thượng nguồn nơi nước bắt đầu chảy xuống, "Hạ" là hạ lưu nơi sông chia nhánh đổ ra biển.',
      chronologyGeoHint:
        'Biển Địa Trung Hải nằm ở phía Bắc Ai Cập; các nhánh sông Nile đổ vào biển lớn ở hướng này.',
    },
    shortExplanation:
      'Tên gọi dựa vào địa hình và chiều chảy của sông Nile: nước chảy từ vùng đất cao phía Nam (Thượng) xuôi về vùng châu thổ thấp phía Bắc (Hạ) ra Địa Trung Hải.',
    deepDive: {
      whyCorrect:
        'Khái niệm "Thượng – Hạ" trong địa lý cổ đại luôn gắn với độ cao địa hình và chiều chảy dòng sông chứ không theo hướng Bắc – Nam trên bản đồ hiện đại. Nhờ dòng chảy xuôi về Bắc kết hợp gió mậu dịch thường thổi ngược về Nam, thuyền Ai Cập có thể thả trôi xuôi dòng đi Bắc và giương buồm đi ngược về Nam — tạo thành tuyến cao tốc tự nhiên gắn kết cả vương quốc.',
      wrongOptionsContrast:
        'Ai Cập không liên quan đến dãy Alps (châu Âu), và tên gọi phản ánh trực tiếp địa hình lưu vực sông chứ không phải đặt ngẫu nhiên.',
      causalChain: {
        cause: 'Sông Nile chảy Nam → Bắc còn gió thổi chủ đạo Bắc → Nam.',
        decisionOrTurningPoint:
          'Người Ai Cập khai thác giao thông thủy hai chiều thuận lợi để thống nhất hành chính và vận chuyển lương thực, đá xây dựng.',
        longTermImpact:
          'Tạo nên một quốc gia thống nhất sớm và ổn định bậc nhất thế giới cổ đại.',
      },
      sources: [
        'Toby Wilkinson, "The Rise and Fall of Ancient Egypt", Bloomsbury (2010)',
      ],
      followUpSuggestions: [
        'Vì sao vương miện kép của Pharaoh Ai Cập lại kết hợp cả màu đỏ và màu trắng?',
        'Vì sao Thung lũng các vị Vua lại được chọn ở Thượng Ai Cập thay vì tiếp tục xây Kim tự tháp ở Giza?',
      ],
    },
  },
  {
    id: 'q-gr-parthenon-optics',
    categoryId: 'greece',
    lessonId: 'lesson-greece-athens',
    difficulty: 'hard',
    eventTitle: 'Đền Parthenon · Kiến trúc Cổ điển',
    era: '447 – 432 TCN',
    question:
      'Chiêm ngưỡng hàng cột đá cẩm thạch của Đền Parthenon trên đỉnh Acropolis: Vì sao các kiến trúc sư Hy Lạp cố tình làm thân cột hơi phình nhẹ (entasis) và nền đền hơi vồng lên ở giữa thay vì xây thẳng tắp tuyệt đối?',
    options: [
      'Để hiệu chỉnh ảo giác quang học của mắt người, giúp công trình nhìn từ xa trông cân đối, vững chãi và giàu sức sống',
      'Do kỹ thuật đẽo đá cổ đại chưa đủ chính xác nên đá bị cong khi lắp ghép',
      'Để tạo độ dốc làm đường trượt cho xe ngựa đi vào bên trong đền',
      'Do yêu cầu của Đế quốc Ba Tư sau khi chiếm đóng Athens',
    ],
    correctIndex: 0,
    imageId: 'PLATE-GR-PARTHENON',
    backdropImageId: 'BG-SEA-WAVE',
    relatedImageId: 'PLATE-GR-AGORA',
    lifelines: {
      documentClue:
        'Mắt người khi nhìn một đường ngang quá dài hoặc hàng cột thẳng đứng trên nền trời sáng thường có ảo giác đường ngang bị võng xuống và cột bị lõm vào ở giữa.',
      chronologyGeoHint:
        'Xây dựng năm 447–432 TCN thời Pericles — sau khi Hy Lạp đã đánh bại Ba Tư và đang ở đỉnh cao nghệ thuật.',
    },
    shortExplanation:
      'Người Hy Lạp chủ động dùng kỹ thuật hiệu chỉnh quang học (entasis, độ vồng nền stylobate) để triệt tiêu ảo giác thị giác, tạo cảm giác hoàn mỹ tuyệt đối cho mắt nhìn.',
    deepDive: {
      whyCorrect:
        'Kiến trúc sư Ictinus và Callicrates hiểu rõ sinh lý thị giác: nếu xây nền phẳng tuyệt đối dài gần 70 m, mắt người nhìn từ dưới đồi Acropolis sẽ thấy phần giữa như bị võng xuống. Do đó, họ cho nền đền vồng nhẹ vài centimet và các cột góc hơi dày hơn, nghiêng nhẹ vào trong — đòi hỏi sai số cắt đá ở mức milimet, chứng tỏ trình độ hình học xuất sắc chứ hoàn toàn không phải lỗi thi công.',
      wrongOptionsContrast:
        'Parthenon được xây sau chiến thắng trước Ba Tư để tôn vinh Athena và khẳng định vị thế Athens; nền đền cao dốc không phải đường cho xe ngựa.',
      causalChain: {
        cause: 'Các công trình đá lớn trước đó cho thấy đường thẳng hình học đôi khi gây cảm giác cứng nhắc hoặc bị võng trước mắt người.',
        decisionOrTurningPoint:
          'Áp dụng hàng loạt điều chỉnh cong tinh vi cho từng khối đá cẩm thạch Pentelic riêng biệt.',
        longTermImpact:
          'Định lập chuẩn mực vàng của kiến trúc cổ điển phương Tây kéo dài hơn 2.400 năm.',
      },
      sources: [
        'Mary Beard, "The Parthenon", Harvard University Press (2003)',
        'UNESCO World Heritage Centre — Acropolis, Athens',
      ],
      followUpSuggestions: [
        'Đền Parthenon ban đầu có màu trắng tinh như hiện nay hay từng được sơn nhiều màu rực rỡ?',
        'Vì sao phần mái và một phần cột của đền Parthenon bị hư hại nặng vào thế kỷ XVII?',
      ],
    },
  },
  {
    id: 'q-gr-democracy',
    categoryId: 'greece',
    lessonId: 'lesson-greece-athens',
    difficulty: 'easy',
    eventTitle: 'Thành bang Athens Cổ điển',
    era: 'Thế kỷ V TCN',
    question:
      'Quan sát sinh hoạt công dân tại quảng trường Agora dưới chân đồi Acropolis: Thể chế chính trị tại Athens thời Pericles vận hành khác biệt cốt lõi ở điểm nào so với mô hình nghị viện đại diện hiện đại?',
    options: [
      'Công dân đủ điều kiện tự mình họp tại Đại hội (Ecclesia) để trực tiếp tranh luận và giơ tay biểu quyết luật pháp, không chỉ bầu người thay mặt',
      'Mọi cư dân bao gồm phụ nữ và nô lệ đều được bỏ phiếu trực tuyến hàng tuần',
      'Chỉ duy nhất Hoàng đế có quyền ban hành mọi đạo luật mà không cần họp',
      'Các đạo luật được quyết định hoàn toàn bằng đấu kiếm trên đấu trường',
    ],
    correctIndex: 0,
    imageId: 'PLATE-GR-AGORA',
    backdropImageId: 'BG-SEA-WAVE',
    relatedImageId: 'PLATE-GR-PARTHENON',
    lifelines: {
      documentClue:
        'Từ "Demokratia" gồm "demos" (nhân dân/công dân) và "kratos" (quyền lực); hàng nghìn công dân nam Athens tự tập trung tại đồi Pnyx để giơ tay biểu quyết.',
      chronologyGeoHint:
        'Thế kỷ V TCN tại thành bang Athens — quy mô dân số nhỏ hơn nhiều so với quốc gia hiện đại nên có thể họp trực tiếp.',
    },
    shortExplanation:
      'Ở Athens cổ đại, công dân nam trưởng thành trực tiếp tụ họp tại Ecclesia để thảo luận, bỏ phiếu luật và thậm chí bốc thăm đảm nhiệm chức vụ hành chính.',
    deepDive: {
      whyCorrect:
        'Vì thành bang Athens có quy mô vừa phải (khoảng 30.000–50.000 công dân nam trưởng thành), họ có thể tổ chức Đại hội trực tiếp trên đồi Pnyx khoảng 40 lần mỗi năm. Để tránh tình trạng nhóm giàu thao túng bầu cử, nhiều chức vụ hành chính và bồi thẩm đoàn còn được chọn bằng phương pháp bốc thăm ngẫu nhiên (kleroterion).',
      wrongOptionsContrast:
        'Dân chủ Athens vẫn mang giới hạn lịch sử sâu sắc: phụ nữ, người ngoại tỉnh (Metics) và nô lệ không có quyền bỏ phiếu; và Athens không có chế độ Hoàng đế độc tài vào thời Pericles.',
      causalChain: {
        cause: 'Mâu thuẫn gay gắt giữa quý tộc đất đai và tầng lớp bình dân, thương nhân, thủy thủ đóng góp lớn cho hải quân Athens.',
        decisionOrTurningPoint:
          'Cải cách của Solon, Cleisthenes và Pericles mở rộng quyền tham chính và trả phụ cấp cho công dân nghèo đi họp.',
        longTermImpact:
          'Khai sinh khái niệm nhà nước pháp quyền, trách nhiệm giải trình và văn hóa tranh luận công khai.',
      },
      sources: [
        'Aristotle, "Hiến pháp thành Athens" (Athenaion Politeia)',
        'Josiah Ober, "Democracy and Knowledge", Princeton University Press (2008)',
      ],
      followUpSuggestions: [
        'Vì sao triết gia Socrates và Plato lại có những phê phán gay gắt đối với nền dân chủ Athens?',
        'Hình thức "bỏ phiếu mảnh gốm" (Ostracism) ở Athens dùng để làm gì?',
      ],
    },
  },
  {
    id: 'q-rm-colosseum-engineering',
    categoryId: 'rome',
    lessonId: 'lesson-rome-empire',
    difficulty: 'medium',
    eventTitle: 'Kỹ thuật Xây dựng La Mã · Colosseum',
    era: '72 – 80 SCN',
    question:
      'Quan sát kiến trúc nhiều tầng vòm của Đấu trường Colosseum: Yếu tố kỹ thuật nào giúp người La Mã xây dựng công trình đồ sộ sức chứa hơn 50.000 người đứng vững suốt gần 2.000 năm?',
    options: [
      'Kết hợp hệ thống vòm cuốn phân tán lực và bê tông La Mã trộn tro núi lửa (pozzolana) có độ kết dính siêu bền',
      'Sử dụng khung thép không gỉ nhập khẩu từ châu Mỹ',
      'Chạm khắc toàn bộ đấu trường từ một ngọn núi đá hoa cương nguyên khối',
      'Xây hoàn toàn bằng gỗ tuyết tùng ghép mộng không dùng vữa',
    ],
    correctIndex: 0,
    imageId: 'PLATE-RM-COLOSSEUM',
    backdropImageId: 'BG-ANCIENT-CHARIOT',
    relatedImageId: 'MAP-RM-MEDITERRANEAN',
    lifelines: {
      documentClue:
        'Người La Mã sử dụng loại đá nhẹ hơn (đá bọt) ở các tầng trên cao và đá travertine cứng chắc ở tầng nền, liên kết bằng vữa trộn tro núi lửa vùng Pozzuoli.',
      chronologyGeoHint:
        'Thế kỷ I SCN tại trung tâm thành Rome; thép hiện đại và tiếp xúc châu Mỹ phải hơn 1.400 năm sau mới có.',
    },
    shortExplanation:
      'Kết cấu vòm cuốn (arch & vault) phân bổ trọng lượng xuống móng kết hợp bê tông trộn tro núi lửa pozzolana là bí quyết trường tồn của kiến trúc La Mã.',
    deepDive: {
      whyCorrect:
        'Khác với kiến trúc cột – dầm ngang kiểu Hy Lạp bị giới hạn khẩu độ, hệ thống vòm cuốn của La Mã truyền lực nén xuống các trụ đá dày, cho phép xây công trình nhiều tầng rỗng thoáng mà vẫn cực kỳ vững chắc. Đặc biệt, bê tông La Mã trộn tro núi lửa và vôi sống có khả năng tự kết tinh lấp vi nứt khi gặp ẩm — điều mà khoa học vật liệu hiện đại vẫn đang học hỏi.',
      wrongOptionsContrast:
        'Thép công nghiệp chỉ xuất hiện từ thế kỷ XIX; Colosseum được xây lắp trên nền hồ nhân tạo cũ của cung điện Nero chứ không đục từ núi đá nguyên khối.',
      causalChain: {
        cause: 'Triều đại Flavian muốn xây một công trình công cộng vĩ đại trả lại đất trung tâm Rome cho dân chúng sau thời Nero.',
        decisionOrTurningPoint:
          'Ứng dụng đồng bộ vòm cuốn, bê tông pozzolana và 80 lối thoát hiểm (vomitoria) khoa học.',
        longTermImpact:
          'Trở thành nguyên mẫu cho thiết kế sân vận động hiện đại trên toàn thế giới ngày nay.',
      },
      sources: [
        'Keith Hopkins & Mary Beard, "The Colosseum", Harvard University Press (2005)',
      ],
      followUpSuggestions: [
        'Mái che nắng khổng lồ (Velarium) của Colosseum được vận hành như thế nào?',
        'Vì sao Hoàng đế Vespasian lại chọn xây Colosseum đúng trên hồ nước cũ của cung điện Nero?',
      ],
    },
  },
  {
    id: 'q-rm-mare-nostrum',
    categoryId: 'rome',
    lessonId: 'lesson-rome-empire',
    difficulty: 'medium',
    eventTitle: 'Cực thịnh Đế chế La Mã (117 SCN)',
    era: 'Thời Hoàng đế Trajan',
    question:
      'Quan sát bản đồ Đế chế La Mã năm 117 SCN: Vì sao người La Mã gọi Địa Trung Hải là "Mare Nostrum" (Biển của chúng ta) và vùng biển này đóng vai trò gì đối với sự tồn tại của đế chế?',
    options: [
      'Vì toàn bộ bờ biển bao quanh Địa Trung Hải thuộc quyền kiểm soát của La Mã, biến nó thành tuyến vận tải lương thực và quân sự nhanh, rẻ nhất đế chế',
      'Vì Địa Trung Hải là hồ nước ngọt cung cấp nước uống duy nhất cho thành Rome',
      'Vì La Mã không bao giờ mở rộng lãnh thổ ra khỏi bán đảo Ý',
      'Vì người La Mã cấm hoàn toàn tàu buôn đi lại trên biển này',
    ],
    correctIndex: 0,
    imageId: 'MAP-RM-MEDITERRANEAN',
    backdropImageId: 'BG-SEA-WAVE',
    relatedImageId: 'PLATE-RM-COLOSSEUM',
    lifelines: {
      documentClue:
        'Vận chuyển ngũ cốc từ Ai Cập và Bắc Phi bằng tàu buồm qua Địa Trung Hải về cảng Ostia (Rome) rẻ hơn gấp hàng chục lần so với chở bằng xe bò đường bộ.',
      chronologyGeoHint:
        'Sau khi đánh bại Carthage và sáp nhập Ai Cập, mọi hải cảng lớn quanh Địa Trung Hải đều nằm trong lãnh thổ La Mã.',
    },
    shortExplanation:
      'Khi kiểm soát toàn bộ vành đai Địa Trung Hải và dẹp sạch hải tặc, La Mã biến vùng biển này thành mạch máu kinh tế chở ngũ cốc từ Ai Cập nuôi sống thủ đô hơn 1 triệu dân.',
    deepDive: {
      whyCorrect:
        'Thành Rome thời đỉnh cao có hơn 1 triệu dân — vượt xa khả năng tự cung cấp lương thực của vùng đất xung quanh. Kiểm soát tuyệt đối Địa Trung Hải giúp đoàn tàu ngũ cốc (annona) từ Ai Cập và Bắc Phi cập cảng Ostia đều đặn, đồng thời giúp các quân đoàn cơ động nhanh giữa châu Âu, Bắc Phi và Cận Đông.',
      wrongOptionsContrast:
        'Địa Trung Hải là biển nước mặn (Rome lấy nước ngọt bằng hệ thống cầu dẫn nước Aqueduct từ núi); La Mã khuyến khích mạnh mẽ thương mại đường biển.',
      causalChain: {
        cause: 'Thắng lợi trong Chiến tranh Punic trước Carthage và sáp nhập vựa lúa Ai Cập (30 TCN).',
        decisionOrTurningPoint:
          'Xây dựng hải quân tuần tra dẹp cướp biển, mở rộng hải cảng Ostia và áp dụng đồng tiền chung Denarius.',
        longTermImpact:
          'Tạo nên thị trường thống nhất xuyên lục địa suốt thời kỳ Pax Romana.',
      },
      sources: [
        'Mary Beard, "SPQR: A History of Ancient Rome" (2015)',
        'Oxford Classical Atlas',
      ],
      followUpSuggestions: [
        'Vì sao sau năm 117 SCN, Hoàng đế Hadrian lại quyết định ngừng mở rộng và cho xây Bức tường Hadrian ở Anh?',
        'Hệ thống cầu dẫn nước Aqueduct của La Mã hoạt động mà không cần máy bơm điện bằng cách nào?',
      ],
    },
  },
  {
    id: 'q-rm-aqueduct-network',
    categoryId: 'rome',
    lessonId: 'lesson-rome-empire',
    difficulty: 'medium',
    eventTitle: 'Hạ tầng Thủy lợi Đô thị Cổ đại',
    era: 'Thế kỷ II TCN – Thế kỷ II SCN',
    question:
      'Quan sát công trình cầu vòm đá nhiều tầng bắc qua thung lũng: Người La Mã cổ đại làm thế nào để đưa hàng trăm nghìn mét khối nước sạch từ núi cao về thành phố mỗi ngày khi chưa hề có máy bơm điện?',
    options: [
      'Xây máng dẫn nước nghiêng đều theo độ dốc trọng lực chính xác suốt hàng chục kilômét xuyên núi và vượt thung lũng trên các tầng vòm đá',
      'Dùng hàng trăm nghìn binh sĩ xách từng xô nước xếp hàng nối tiếp nhau',
      'Chờ mưa lớn làm ngập toàn bộ đường phố rồi dự trữ lại',
      'Dùng động cơ hơi nước đốt than đá để bơm nước biển lọc mặn',
    ],
    correctIndex: 0,
    imageId: 'PLATE-RM-AQUEDUCT',
    backdropImageId: 'BG-DAWN-SKY',
    relatedImageId: 'PLATE-RM-COLOSSEUM',
    lifelines: {
      documentClue:
        'Các kỹ sư La Mã dùng thước thủy chuẩn Chorobates để giữ độ dốc cực nhỏ nhưng đều đặn (chỉ vài chục centimet mỗi kilômét), giúp dòng nước tự chảy liên tục.',
      chronologyGeoHint:
        'Kỹ thuật xây dựng thời Cộng hòa muộn – Đế chế La Mã (những thế kỷ quanh công nguyên), trước động cơ hơi nước hơn 1.500 năm.',
    },
    shortExplanation:
      'Cầu dẫn nước (Aqueduct) vận hành hoàn toàn bằng nguyên lý trọng lực nhờ độ dốc tính toán cực chuẩn, kết hợp hầm xuyên núi và cầu vòm vượt thung lũng.',
    deepDive: {
      whyCorrect:
        'Để nước không chảy quá chậm (gây lắng bùn tắc nghẽn) và cũng không quá dốc (làm xói mòn đá), kỹ sư La Mã đo đạc độ cao cực kỳ tỉ mỉ bằng dụng cụ Chorobates và Dioptra. Khi gặp thung lũng sâu, họ dựng 2–3 tầng vòm cuốn xếp chồng để nâng máng nước giữ nguyên độ dốc tự chảy về các bể lắng, đài phun và nhà tắm công cộng tại đô thị.',
      wrongOptionsContrast:
        'Động cơ hơi nước mãi đến thế kỷ XVIII mới ra đời; sức người không thể đáp ứng nhu cầu nước của một siêu đô thị hơn 1 triệu dân như Rome.',
      causalChain: {
        cause: 'Dân số Rome tăng nhanh khiến nước sông Tiber ô nhiễm và các giếng địa phương không đủ dùng.',
        decisionOrTurningPoint:
          'Xây dựng 11 tuyến Aqueduct dẫn nước suối sạch từ vùng đồi cách thành phố tới 90 km.',
        longTermImpact:
          'Cải thiện vệ sinh công cộng, giảm dịch bệnh và trở thành hình mẫu quy hoạch hạ tầng đô thị phương Tây.',
      },
      sources: [
        'Frontinus, "De Aquaeductu" (Thế kỷ I SCN)',
        'UNESCO World Heritage Centre — Pont du Gard',
      ],
      followUpSuggestions: [
        'Nhà tắm công cộng La Mã (Thermae) đóng vai trò văn hóa – xã hội gì bên cạnh việc tắm rửa?',
      ],
    },
  },
  {
    id: 'q-cn-silkroad-map',
    categoryId: 'china',
    lessonId: 'lesson-china-silkroad',
    difficulty: 'easy',
    eventTitle: 'Khai thông Con đường Tơ lụa',
    era: 'Nhà Tây Hán · 138 TCN',
    question:
      'Quan sát bản đồ Con đường Tơ lụa: Mục đích ban đầu của Hán Vũ Đế khi cử sứ giả Trương Khiên đi về phía Tây (Tây Vực) năm 138 TCN là gì?',
    options: [
      'Tìm liên minh quân sự với tộc Đại Nguyệt Chi để cùng đối phó thế lực Hung Nô ở biên giới phía Bắc',
      'Tìm đường biển vượt Thái Bình Dương sang châu Mỹ',
      'Mua máy in chữ rời từ nước Đức',
      'Xây dựng Đấu trường Colosseum tại Trường An',
    ],
    correctIndex: 0,
    imageId: 'MAP-CN-SILKROAD',
    backdropImageId: 'BG-CHINA-SIEGE',
    relatedImageId: 'BG-CHINA-SIEGE',
    lifelines: {
      documentClue:
        'Con đường thương mại nổi tiếng nhất lịch sử cổ đại thực chất lại khởi nguồn từ một nhiệm vụ ngoại giao – quân sự đầy gian truân kéo dài 13 năm.',
      chronologyGeoHint:
        'Thời Tây Hán (138 TCN), biên cương phía Bắc Trung Hoa chịu sức ép rất lớn từ kỵ binh Hung Nô.',
    },
    shortExplanation:
      'Trương Khiên ban đầu được cử đi liên kết với Đại Nguyệt Chi chống Hung Nô; tuy không đạt liên minh quân sự, thông tin địa lý ông mang về đã khai mở Con đường Tơ lụa.',
    deepDive: {
      whyCorrect:
        'Lịch sử thường có những hệ quả ngoài dự tính đầy thú vị: mục tiêu trực tiếp của chuyến đi năm 138 TCN là chiến lược an ninh biên giới. Dù Đại Nguyệt Chi đã ổn định cuộc sống mới và từ chối quay lại đánh Hung Nô, bản báo cáo chi tiết của Trương Khiên về các vương quốc phồn thịnh ở Trung Á (Fergana, Sogdiana, Parthia) đã thôi thúc nhà Hán bảo vệ hành lang Hà Tây và mở tuyến giao thương nối Trường An với phương Tây.',
      wrongOptionsContrast:
        'Châu Mỹ, máy in Gutenberg (1450) hay Colosseum (80 SCN) đều không tồn tại hoặc chưa được biết tới vào năm 138 TCN.',
      causalChain: {
        cause: 'Áp lực quân sự từ liên minh bộ lạc Hung Nô buộc Tây Hán tìm đối trọng ngoại giao ở phía Tây.',
        decisionOrTurningPoint:
          'Chuyến đi 13 năm của Trương Khiên (138–126 TCN) lập bản đồ địa lý – thương mại vùng Tây Vực.',
        longTermImpact:
          'Mở ra hơn 1.500 năm giao lưu hàng hóa, công nghệ (giấy, tơ lụa), tôn giáo (Phật giáo) và tri thức Á – Âu.',
      },
      sources: [
        'Tư Mã Thiên, "Sử ký — Đại Uyển liệt truyện"',
        'UNESCO Silk Roads Programme',
      ],
      followUpSuggestions: [
        'Ngoài tơ lụa, những phát minh và tôn giáo nào đã lan truyền mạnh nhất qua Con đường Tơ lụa?',
        'Vì sao đến thế kỷ XV Con đường Tơ lụa trên bộ suy giảm và nhường chỗ cho tuyến hàng hải?',
      ],
    },
  },
  {
    id: 'q-cn-unification',
    categoryId: 'china',
    lessonId: 'lesson-china-silkroad',
    difficulty: 'medium',
    eventTitle: 'Thống nhất Trung Hoa (221 TCN)',
    era: 'Thời Tần · 221 TCN',
    question:
      'Nhìn vào quy mô chiến tranh phân tranh thời Chiến Quốc: Sau khi thống nhất Trung Hoa năm 221 TCN, vì sao Tần Thủy Hoàng đặc biệt ưu tiên chuẩn hóa chữ viết, đơn vị đo lường và chiều rộng trục bánh xe trên toàn quốc?',
    options: [
      'Để xóa bỏ rào cản vùng miền giữa 6 nước cũ, bảo đảm mệnh lệnh hành chính, thu thuế và vận tải quân sự – thương mại thông suốt',
      'Để ngăn cản người dân đọc sách và học nghề nông',
      'Vì các nước cũ chưa từng có chữ viết trước năm 221 TCN',
      'Để xuất khẩu xe ngựa sang Nhật Bản',
    ],
    correctIndex: 0,
    imageId: 'BG-CHINA-SIEGE',
    backdropImageId: 'BG-CHINA-SIEGE',
    relatedImageId: 'MAP-CN-SILKROAD',
    lifelines: {
      documentClue:
        'Trước năm 221 TCN, mỗi nước chư hầu dùng một kiểu chữ, tiền xu, cân đong và khổ đường xe khác nhau — xe nước này không đi vừa vết bánh xe đường đất nước kia.',
      chronologyGeoHint:
        'Chính sách nổi tiếng trong sử sách: "Thư đồng văn, xa đồng quỹ" (Chữ cùng một kiểu, xe cùng một khổ trục).',
    },
    shortExplanation:
      'Chuẩn hóa văn tự, tiền tệ, đo lường và khổ trục xe ("thư đồng văn, xa đồng quỹ") giúp hợp nhất hành chính, kinh tế và giao thông của một đế chế rộng lớn.',
    deepDive: {
      whyCorrect:
        'Chinh phục bằng quân sự chỉ là bước đầu; để một lãnh thổ rộng lớn từng chia cắt suốt hàng trăm năm không tan rã trở lại, bộ máy trung ương bắt buộc phải thống nhất "hệ điều hành" xã hội. Cùng một hệ chữ viết giúp sắc lệnh từ Hàm Dương đọc hiểu được ở mọi địa phương bất kể phương ngữ nói khác nhau; cùng khổ trục xe giúp xe lương và xe quân sự chạy xuyên suốt đường cái quan.',
      wrongOptionsContrast:
        'Sáu nước thời Chiến Quốc đều có hệ chữ viết phát triển rực rỡ nhưng khác biệt nhau; chính sách chuẩn hóa nhằm tăng hiệu quả quản trị và giao thương nội địa.',
      causalChain: {
        cause: 'Hơn 500 năm chia cắt thời Xuân Thu – Chiến Quốc tạo ra hàng chục chuẩn chữ viết, tiền tệ và đo lường rời rạc.',
        decisionOrTurningPoint:
          '221 TCN: Thừa tướng Lý Tư và Tần Thủy Hoàng thực thi chuẩn hóa toàn quốc về văn tự (Tiểu triện), tiền đồng (Bán lạng) và giao thông.',
        longTermImpact:
          'Tạo nền tảng văn hóa – hành chính thống nhất kéo dài suốt hai thiên niên kỷ lịch sử Trung Hoa.',
      },
      sources: [
        'Tư Mã Thiên, "Sử ký — Tần Thủy Hoàng bản kỷ"',
      ],
      followUpSuggestions: [
        'Vì sao nhà Tần thống nhất thành công nhưng lại sụp đổ rất nhanh chỉ sau 15 năm?',
        'Vai trò của chữ viết thống nhất đối với việc truyền bá văn hóa Đông Á lớn đến mức nào?',
      ],
    },
  },
  {
    id: 'q-jp-edo-castle',
    categoryId: 'japan',
    lessonId: 'lesson-japan-edo',
    difficulty: 'medium',
    eventTitle: 'Thành cổ Nhật Bản & Mạc phủ Tokugawa',
    era: 'Thời Edo · 1603 – 1868',
    question:
      'Quan sát kiến trúc thành cổ phong kiến Nhật Bản trên nền đá cao: Bên cạnh hệ thống thành trì kiên cố, Mạc phủ Tokugawa đã áp dụng biện pháp chính trị thông minh nào để duy trì hơn 260 năm hòa bình nội địa?',
    options: [
      'Chính sách "Tham cần giao đại" (Sankin-kōtai), buộc các lãnh chúa Daimyo định kỳ đến chầu ở Edo và để gia đình ở lại thủ đô',
      'Xóa bỏ hoàn toàn các lãnh địa và trao toàn quyền cho thương nhân châu Âu',
      'Cấm xây dựng trường học trên toàn lãnh thổ Nhật Bản',
      'Di dời thủ đô Nhật Bản sang đảo Java',
    ],
    correctIndex: 0,
    imageId: 'PLATE-JP-CASTLE',
    backdropImageId: 'BG-INK-CAVALRY',
    relatedImageId: 'PLATE-JP-CASTLE',
    lifelines: {
      documentClue:
        'Biện pháp này vừa giám sát lòng trung thành của các lãnh chúa địa phương, vừa khiến họ tiêu tốn tài chính vào việc đi lại và duy trì dinh thự tại Edo nên khó tích tụ binh lực nổi loạn.',
      chronologyGeoHint:
        'Áp dụng từ thế kỷ XVII dưới thời Tướng quân Tokugawa Iemitsu tại kinh đô Edo (Tokyo ngày nay).',
    },
    shortExplanation:
      'Chế độ "Tham cần giao đại" (Sankin-kōtai) kiểm soát các lãnh chúa địa phương, ngăn nội chiến đồng thời vô tình thúc đẩy mạnh mẽ hệ thống đường bộ, thương mại và đô thị hóa Edo.',
    deepDive: {
      whyCorrect:
        'Sau hàng trăm năm nội chiến đẫm máu thời Sengoku, bài toán sống còn của Mạc phủ Tokugawa là ngăn các Daimyo hùng mạnh nổi dậy mà không cần liên tục dùng vũ lực. Sankin-kōtai vừa giữ vợ con Daimyo ở Edo làm bảo đảm chính trị, vừa tiêu hao ngân khố quân sự của họ vào chi phí hành trình rầm rộ — biến tiềm năng chiến tranh thành dòng tiền nuôi sống mạng lưới trạm dịch, quán trọ và thương nhân khắp nước Nhật.',
      wrongOptionsContrast:
        'Thời Edo thực hiện kiểm soát ngoại thương chặt chẽ (Sakoku), không trao quyền cho châu Âu; trái lại giáo dục (trường chùa Terakoya) phát triển rất rộng rãi.',
      causalChain: {
        cause: 'Nguy cơ các lãnh chúa địa phương nổi dậy tái diễn nội chiến sau trận Sekigahara (1600).',
        decisionOrTurningPoint:
          'Luật hóa chế độ Sankin-kōtai cùng quy định "Nhất quốc nhất thành" (mỗi phiên chỉ giữ một tòa thành chính).',
        longTermImpact:
          'Tạo hơn 260 năm hòa bình, biến Edo thành một trong những thành phố đông dân nhất thế giới thế kỷ XVIII và tạo nền móng cho Minh Trị Duy Tân.',
      },
      sources: [
        'Andrew Gordon, "A Modern History of Japan", Oxford University Press (2019)',
      ],
      followUpSuggestions: [
        'Vì sao Nhật Bản thời Minh Trị (1868) lại hiện đại hóa nhanh hơn nhiều quốc gia châu Á khác cùng thời?',
        'Vì sao nền đá thành cổ Nhật Bản thường có độ cong thoai thoải hình chiếc quạt?',
      ],
    },
  },
  {
    id: 'q-inv-gutenberg',
    categoryId: 'inventions',
    lessonId: 'lesson-europe-inventions',
    difficulty: 'easy',
    eventTitle: 'Cách mạng In ấn Gutenberg',
    era: 'Khoảng 1450 · Mainz, Đức',
    question:
      'Quan sát bộ khuôn chữ in rời trên bàn trưng bày bảo tàng: Vì sao máy in chữ rời kim loại của Johannes Gutenberg (khoảng 1450) được coi là chất xúc tác vĩ đại nhất cho thời Phục Hưng và Cách mạng Khoa học?',
    options: [
      'Giảm mạnh giá thành và thời gian sản xuất sách, giúp tri thức khoa học – tư tưởng lan truyền rộng rãi vượt khỏi độc quyền của thiểu số',
      'Vì đây là phát minh đầu tiên trên thế giới tạo ra giấy từ vỏ cây',
      'Vì máy in chạy bằng động cơ điện một chiều ngay từ thế kỷ XV',
      'Vì máy in chỉ được dùng để in tiền giấy cho Đế chế La Mã',
    ],
    correctIndex: 0,
    imageId: 'PLATE-INV-ARCHIVE',
    backdropImageId: 'BG-SEA-CAVE',
    relatedImageId: 'MAP-EU-DISCOVERY',
    lifelines: {
      documentClue:
        'Trước Gutenberg, chép tay một cuốn Kinh Thánh mất khoảng một năm; sau Gutenberg, trong vòng 50 năm châu Âu đã in hơn 15–20 triệu bản sách!',
      chronologyGeoHint:
        'Giữa thế kỷ XV tại Đức; giấy được phát minh ở Trung Quốc từ thời Hán (105 SCN), còn điện lực chỉ xuất hiện thế kỷ XIX.',
    },
    shortExplanation:
      'Kỹ thuật đúc chữ rời kim loại kết hợp máy ép giúp nhân bản sách nhanh, rẻ và chính xác, tạo nên cuộc bùng nổ tri thức và tranh luận khoa học khắp châu Âu.',
    deepDive: {
      whyCorrect:
        'Sự đột phá của Gutenberg không chỉ nằm ở chữ rời (Trung Quốc với Tất Thăng thế kỷ XI và Triều Tiên thế kỷ XIII đã có chữ rời đất nung và kim loại), mà ở hệ thống đồng bộ phù hợp với bảng chữ cái Latinh ít ký tự: khuôn đúc hợp kim chì-thiếc-antimon chính xác, mực gốc dầu bám kim loại và máy ép cơ học. Khi sách rẻ hơn hàng chục lần, nhà khoa học có thể đối chiếu, phản biện và kế thừa công trình của nhau thay vì làm lại từ đầu.',
      wrongOptionsContrast:
        'Giấy có nguồn gốc từ Trung Quốc thời Hán; máy in Gutenberg vận hành hoàn toàn bằng sức tay cơ học, không có điện.',
      causalChain: {
        cause: 'Nhu cầu tri thức tăng mạnh tại các đại học và đô thị châu Âu thời Phục Hưng trong khi chép tay quá đắt đỏ và dễ sai sót.',
        decisionOrTurningPoint:
          'Khoảng 1450: Gutenberg hoàn thiện dây chuyền in chữ rời kim loại tại Mainz.',
        longTermImpact:
          'Thúc đẩy phong trào Nhân văn, Cải cách Tôn giáo, phổ biến chữ quốc ngữ châu Âu và Cách mạng Khoa học.',
      },
      historiographicalDebate:
        'Sử học hiện đại luôn nhấn mạnh đóng góp tiên phong về nghề in khắc gỗ và chữ rời của Đông Á (Tất Thăng thời Tống năm 1040, sách Jikji của Triều Tiên năm 1377) bên cạnh cuộc cách mạng cơ khí hóa in ấn của Gutenberg.',
      sources: [
        'Elizabeth Eisenstein, "The Printing Press as an Agent of Change", Cambridge University Press',
        'Gutenberg Museum Mainz Archives',
      ],
      followUpSuggestions: [
        'Vì sao chữ rời phát minh sớm ở Trung Quốc và Triều Tiên nhưng lại bùng nổ đại trà nhanh hơn ở châu Âu thế kỷ XV?',
        'Máy in đã tác động thế nào đến sự ra đời của khoa học thực nghiệm?',
      ],
    },
  },
  {
    id: 'q-eu-discovery-map',
    categoryId: 'europe',
    lessonId: 'lesson-europe-inventions',
    difficulty: 'medium',
    eventTitle: 'Hải trình Vượt Đại dương (1488 – 1522)',
    era: 'Cuối TK XV – Đầu TK XVI',
    question:
      'Quan sát đội thuyền buồm Caravel rẽ sóng ra khơi: Động lực kinh tế – địa chính trị trực tiếp nào đã thúc đẩy Bồ Đào Nha và Tây Ban Nha mạo hiểm mở tuyến hàng hải vượt đại dương tới phương Đông?',
    options: [
      'Tuyến đường bộ buôn gia vị và tơ lụa qua Trung Đông bị kiểm soát chặt và đánh thuế nặng sau khi Đế quốc Ottoman nắm giữ Constantinople (1453)',
      'Châu Âu đã hoàn toàn cạn kiệt nguồn nước ngọt nên phải ra khơi tìm nước',
      'Họ muốn tìm tuyến đường sắt xuyên Thái Bình Dương',
      'Các vua châu Âu muốn di dời toàn bộ dân cư sang Nam Cực',
    ],
    correctIndex: 0,
    imageId: 'PLATE-EU-CARAVEL',
    backdropImageId: 'BG-SEA-WAVE',
    relatedImageId: 'MAP-EU-DISCOVERY',
    lifelines: {
      documentClue:
        'Gia vị (tiêu, đinh hương, nhục đậu khấu) lúc bấy giờ quý như vàng vì dùng bảo quản thực phẩm và dược liệu; ai nắm được tuyến biển trực tiếp tới Ấn Độ và Đông Nam Á sẽ nắm nguồn lợi khổng lồ.',
      chronologyGeoHint:
        'Mốc lịch sử quan trọng ngay trước thời kỳ này: Constantinople thất thủ năm 1453.',
    },
    shortExplanation:
      'Việc tuyến thương mại đường bộ qua Địa Trung Hải – Trung Đông trở nên đắt đỏ và bị độc quyền đã buộc các quốc gia ven Đại Tây Dương tìm hải trình trực tiếp tới châu Á.',
    deepDive: {
      whyCorrect:
        'Ở châu Âu thế kỷ XV, gia vị từ Ấn Độ và quần đảo Maluku (Indonesia) phải đi qua nhiều trung gian Ả Rập, Ottoman và thương nhân Venice, khiến giá đội lên hàng chục lần. Bồ Đào Nha và Tây Ban Nha nằm ở rìa Tây châu Âu lại sẵn kỹ thuật đóng tàu Caravel, la bàn và thước Astrolabe nên đã chọn hướng đột phá ra đại dương — mở ra kỷ nguyên kết nối toàn cầu.',
      wrongOptionsContrast:
        'Đường sắt thế kỷ XIX chưa hề tồn tại; Nam Cực mãi đến năm 1820 mới được phát hiện.',
      causalChain: {
        cause: 'Ách tắc và chi phí trung gian quá cao trên tuyến thương mại gia vị truyền thống sau 1453.',
        decisionOrTurningPoint:
          'Bồ Đào Nha đi vòng châu Phi (Vasco da Gama 1498), Tây Ban Nha đi về phía Tây (Columbus 1492, Magellan 1519).',
        longTermImpact:
          'Kết nối năm châu lục, tạo ra "Trao đổi Columbus" về cây trồng – vật nuôi, đồng thời mở đầu thời kỳ thực dân hóa toàn cầu.',
      },
      sources: [
        'Felipe Fernández-Armesto, "Pathfinders: A Global History of Exploration"',
        'British Library Cartographic Archives',
      ],
      followUpSuggestions: [
        '"Trao đổi Columbus" đã đưa những loại cây trồng nào từ châu Mỹ trở thành món ăn quen thuộc ở Việt Nam và châu Á?',
        'Tàu Caravel có thiết kế cánh buồm gì đặc biệt giúp đi ngược gió tốt hơn tàu cổ?',
      ],
    },
  },
  {
    id: 'q-wars-kadesh-chariot',
    categoryId: 'wars',
    lessonId: 'lesson-wars-chariots-cavalry',
    difficulty: 'hard',
    eventTitle: 'Chiến xa cổ đại & Trận Kadesh',
    era: '1274 TCN · Cận Đông',
    question:
      'Quan sát hình ảnh chiến trường chiến xa cổ đại: Trận Kadesh (1274 TCN) giữa Ai Cập (Ramesses II) và Đế quốc Hittite nổi tiếng không chỉ vì quy mô hàng nghìn chiến xa, mà còn dẫn tới văn kiện lịch sử độc nhất nào?',
    options: [
      'Hòa ước Ai Cập – Hittite (1259 TCN) — hiệp ước hòa bình thành văn song phương cổ nhất thế giới còn lưu giữ đến nay',
      'Hiến chương Liên Hợp Quốc tại San Francisco',
      'Bản Tuyên ngôn Nhân quyền và Dân quyền của Pháp',
      'Hiệp ước Bạch Đằng thời nhà Trần',
    ],
    correctIndex: 0,
    imageId: 'BG-ANCIENT-CHARIOT',
    backdropImageId: 'BG-ANCIENT-CHARIOT',
    relatedImageId: 'PLATE-EG-GIZA',
    lifelines: {
      documentClue:
        'Bản sao khắc chữ hình nêm của văn kiện này hiện được trưng bày trang trọng tại Trụ sở Liên Hợp Quốc ở New York như biểu tượng sớm nhất của ngoại giao hòa bình.',
      chronologyGeoHint:
        'Thời gian: thế kỷ XIII TCN, giữa hai siêu cường Thời đại Đồ đồng ở vùng Levant (Syria ngày nay).',
    },
    shortExplanation:
      'Sau trận Kadesh bất phân thắng bại với tổn thất nặng nề, Ai Cập và Hittite đã ký Hòa ước Kadesh (1259 TCN) — hiệp ước hòa bình thành văn cổ nhất còn nguyên vẹn.',
    deepDive: {
      whyCorrect:
        'Sau nhiều năm giằng co tốn kém ở Syria và trước mối đe dọa mới từ đế quốc Assyria đang trỗi dậy, cả Pharaoh Ramesses II lẫn vua Hattusili III đều nhận ra chiến tranh không thể tiêu diệt hoàn toàn đối phương. Họ ký kết Hòa ước 1259 TCN bằng cả tiếng Ai Cập và tiếng Akkadian (ngôn ngữ ngoại giao quốc tế lúc đó), cam kết không xâm lược, tương trợ phòng thủ và dẫn độ tội phạm.',
      wrongOptionsContrast:
        'Hiến chương LHQ (1945) và Tuyên ngôn Pháp (1789) diễn ra hơn 3.000 năm sau.',
      causalChain: {
        cause: 'Trận chiến xa khốc liệt tại Kadesh (1274 TCN) dẫn tới thế cân bằng kiệt sức giữa hai đế chế.',
        decisionOrTurningPoint:
          '1259 TCN: Ký kết Hòa ước Kadesh song ngữ trên bảng bạc và khắc trên tường đền Karnak.',
        longTermImpact:
          'Mở ra hàng thập kỷ hòa bình, hôn nhân ngoại giao và đặt nền móng cho luật pháp quốc tế cổ đại.',
      },
      sources: [
        'Trevor Bryce, "The Kingdom of the Hittites", Oxford University Press',
        'United Nations — Treaty of Kadesh Replica Exhibition',
      ],
      followUpSuggestions: [
        'Vì sao cả Ai Cập lẫn Hittite trong các bản khắc cổ của mình đều tự nhận mình thắng ở trận Kadesh?',
        'Chiến xa của Ai Cập (2 người) khác chiến xa của Hittite (3 người) ở điểm chiến thuật nào?',
      ],
    },
  },
  {
    id: 'q-figures-tranhungdao',
    categoryId: 'figures',
    lessonId: 'lesson-figures-leadership',
    difficulty: 'easy',
    eventTitle: 'Hội nghị Diên Hồng & Kế sách Giữ nước',
    era: 'Nhà Trần · Thế kỷ XIII',
    question:
      'Trước sức mạnh áp đảo của kỵ binh Nguyên – Mông, kế sách chính trị – xã hội cốt lõi nào đã giúp triều Trần dưới sự dẫn dắt của Trần Hưng Đạo tạo nên sức mạnh toàn dân bất khả chiến bại?',
    options: [
      'Gác lại hiềm khích nội bộ, triệu tập bô lão Hội nghị Diên Hồng thống nhất ý chí và thực thi tư tưởng "Khoan thư sức dân để làm kế sâu rễ bền gốc"',
      'Đối đầu trực diện bằng kỵ binh nặng trên thảo nguyên rộng lớn suốt mùa đông',
      'Xây tường thành đá cao 50 mét bao quanh toàn bộ bờ biển',
      'Cầu viện đội tàu chiến từ Tây Ban Nha',
    ],
    correctIndex: 0,
    imageId: 'BG-INK-CAVALRY',
    backdropImageId: 'BG-INK-CAVALRY',
    relatedImageId: 'PLATE-VN-BACHDANG',
    lifelines: {
      documentClue:
        'Trước khi mất năm 1300, Hưng Đạo Đại Vương căn dặn vua Trần Anh Tông câu nói bất hủ về việc nới nhẹ gánh nặng cho dân để bồi đắp gốc rễ quốc gia.',
      chronologyGeoHint:
        'Thế kỷ XIII (1284–1288) tại Đại Việt — nơi triều đình lắng nghe tiếng nói đại diện trăm họ trước giờ xuất quân.',
    },
    shortExplanation:
      'Khối đại đoàn kết hoàng tộc – toàn dân (Hội nghị Diên Hồng) cùng di huấn "Khoan thư sức dân" là cội nguồn sức mạnh giúp Đại Việt 3 lần chiến thắng đế chế Nguyên – Mông.',
    deepDive: {
      whyCorrect:
        'Kỵ binh Mông Cổ gần như vô địch trên bình nguyên thoáng nhưng gặp bất lợi lớn trong khí hậu nhiệt đới ẩm, địa hình sông rạch chằng chịt và đường tiếp tế xa xôi. Chủ trương rút khỏi Thăng Long thực hiện "thanh dã" (vườn không nhà trống) kết hợp tiêu diệt đoàn thuyền lương Vân Đồn đã bẻ gãy hoàn toàn khả năng bám trụ của địch, đẩy thủy quân Ô Mã Nhi vào cái bẫy thủy triều đã tính toán sẵn trên sông Bạch Đằng.',
      wrongOptionsContrast:
        'Đại Việt không đánh trận dàn hàng ngang trên thảo nguyên sở trường của địch, cũng không có sự liên hệ nào với Tây Ban Nha thế kỷ XIII.',
      causalChain: {
        cause: 'Quân Nguyên – Mông sang xâm lược lần thứ 3 (1287–1288) với quy mô lớn gồm cả bộ binh lẫn thủy quân chở lương.',
        decisionOrTurningPoint:
          'Triệt nguồn lương thực địch (thanh dã + thắng trận Vân Đồn) rồi nhử thủy quân rút lui vào bãi cọc Bạch Đằng lúc nước triều rút (9/4/1288).',
        longTermImpact:
          'Đập tan hoàn toàn mưu đồ xâm lược Đại Việt của đế chế Nguyên – Mông, giữ vững độc lập lâu dài.',
      },
      sources: [
        'Ngô Sĩ Liên, "Đại Việt Sử ký Toàn thư — Kỷ nhà Trần"',
      ],
      followUpSuggestions: [
        'Trận Bạch Đằng năm 1288 của Trần Hưng Đạo đã kế thừa và phát triển điều gì so với trận Bạch Đằng năm 938 của Ngô Quyền?',
        'Hội nghị Diên Hồng mang ý nghĩa chính trị – xã hội đặc biệt gì trong lịch sử Việt Nam?',
      ],
    },
  },
  {
    id: 'q-rev-industrial-watt',
    categoryId: 'revolutions',
    lessonId: 'lesson-revolutions-industrial',
    difficulty: 'medium',
    eventTitle: 'Đột phá Năng lượng & Giao thông Cơ giới',
    era: 'Cuối TK XVIII – Đầu TK XIX · Anh',
    question:
      'Quan sát khung cảnh nhà máy hơi nước và cầu đường sắt thời kỳ đầu: Cải tiến bình ngưng và chuyển động quay của James Watt (1769–1784) tạo ra bước ngoặt quyết định nào cho vị trí và quy mô sản xuất công nghiệp?',
    options: [
      'Giải phóng xí nghiệp khỏi sự phụ thuộc vào sức nước ven sông, cho phép tập trung nhà máy tại đô thị, gần mỏ than và cảng biển với hiệu suất vượt trội',
      'Giúp tàu vũ trụ bay lên Mặt Trăng vào năm 1789',
      'Thay thế hoàn toàn than đá bằng năng lượng mặt trời',
      'Xóa bỏ hoàn toàn nhu cầu vận tải đường sắt',
    ],
    correctIndex: 0,
    imageId: 'PLATE-REV-STEAM',
    backdropImageId: 'BG-DAWN-SKY',
    relatedImageId: 'PLATE-INV-ARCHIVE',
    lifelines: {
      documentClue:
        'Trước James Watt, máy dệt chạy bằng guồng nước nên nhà máy bắt buộc phải dựng ven suối thác ở vùng nông thôn hẻo lánh.',
      chronologyGeoHint:
        'Nửa sau thế kỷ XVIII tại Anh — thời kỳ động lực chủ đạo là than đá và hơi nước.',
    },
    shortExplanation:
      'Động cơ hơi nước cải tiến với bình ngưng tụ tách biệt và chuyển động quay giúp đặt nhà máy ở bất cứ đâu có than đá, kích hoạt đô thị hóa và cơ giới hóa giao thông.',
    deepDive: {
      whyCorrect:
        'Máy hơi nước sơ khai của Thomas Newcomen (1712) rất tốn than và chỉ bơm được nước thẳng đứng trong hầm mỏ. Khi James Watt tách riêng bình ngưng để giữ xi-lanh luôn nóng (tiết kiệm ~75% than) và thêm cơ cấu biến chuyển động tịnh tiến thành chuyển động quay tròn, động cơ hơi nước lập tức trở thành "trái tim" vận hành máy dệt, luyện kim, tàu thủy và đầu máy xe lửa.',
      wrongOptionsContrast:
        'Động cơ hơi nước ngược lại đã khai sinh ngành đường sắt và đẩy mạnh tiêu thụ than đá; tàu vũ trụ chỉ xuất hiện giữa thế kỷ XX.',
      causalChain: {
        cause: 'Ngành dệt may và khai thác than ở Anh cần nguồn cơ năng ổn định, không bị cạn nước mùa khô hay đóng băng mùa đông.',
        decisionOrTurningPoint:
          'James Watt kết hợp với nhà đầu tư Matthew Boulton thương mại hóa động cơ hơi nước quay tròn.',
        longTermImpact:
          'Mở kỷ nguyên sản xuất công nghiệp đại trà, hình thành đô thị công nghiệp và tái cấu trúc kinh tế toàn cầu.',
      },
      sources: [
        'Robert C. Allen, "The Industrial Revolution: A Very Short Introduction", Oxford University Press',
      ],
      followUpSuggestions: [
        'Vì sao Cách mạng Công nghiệp lại khởi phát đầu tiên ở nước Anh chứ không phải Pháp hay Trung Quốc thế kỷ XVIII?',
        'Cách mạng Công nghiệp đã thay đổi khái niệm "thời gian làm việc" của con người như thế nào?',
      ],
    },
  },
  {
    id: 'q-eu-renaissance-humanism',
    categoryId: 'europe',
    lessonId: 'lesson-europe-renaissance',
    difficulty: 'easy',
    eventTitle: 'Thành bang Florence · Thế kỷ XIV–XVI',
    era: 'Ý · Thời kỳ Tái sinh Văn hóa',
    question:
      'Quan sát xưởng nghiên cứu giải phẫu, phối cảnh và kiến trúc mái vòm Florence: Tinh thần cốt lõi của trào lưu tư tưởng khởi phát tại đây đề cao điều gì?',
    options: [
      'Tôn vinh giá trị, trí tuệ, khả năng sáng tạo của con người và khuyến khích quan sát thực nghiệm, kế thừa tinh hoa Hy Lạp – La Mã',
      'Từ bỏ hoàn toàn nghệ thuật hội họa và âm nhạc',
      'Đóng cửa tất cả các trường đại học tại châu Âu',
      'Cấm dịch sách từ tiếng Hy Lạp cổ đại',
    ],
    correctIndex: 0,
    imageId: 'PLATE-EU-FLORENCE',
    backdropImageId: 'BG-SEA-WAVE',
    relatedImageId: 'PLATE-GR-PARTHENON',
    lifelines: {
      documentClue:
        'Tên gọi "Renaissance" nghĩa là "Tái sinh" — tái sinh niềm tin vào lý trí con người và vẻ đẹp cân đối của văn minh cổ đại.',
      chronologyGeoHint:
        'Bắt đầu từ thế kỷ XIV tại Florence (Ý), tiêu biểu với Leonardo da Vinci, Michelangelo và Galileo.',
    },
    shortExplanation:
      'Chủ nghĩa Nhân văn Phục Hưng tôn vinh phẩm giá, tư duy độc lập và óc quan sát khoa học của con người, mở đường cho nghệ thuật và khoa học hiện đại.',
    deepDive: {
      whyCorrect:
        'Tại các đô thị thương mại năng động như Florence, Venice, tầng lớp thị dân mới khao khát tri thức thực tế về giải phẫu, phối cảnh hình học, toán học thương mại và đạo đức công dân. Việc tìm lại và dịch rộng rãi các tác phẩm Hy Lạp – La Mã cổ đại giúp các nghệ sĩ và học giả không chỉ sao chép quá khứ mà còn bứt phá sang phương pháp thực nghiệm khoa học.',
      wrongOptionsContrast:
        'Thời Phục Hưng chính là thời kỳ bùng nổ rực rỡ nhất của hội họa, điêu khắc, dịch thuật và các trường đại học châu Âu.',
      causalChain: {
        cause: 'Sự phồn thịnh của các thành bang thương mại Ý và luồng học giả mang bản thảo cổ đại hội tụ về Tây Âu.',
        decisionOrTurningPoint:
          'Nghệ sĩ và học giả chuyển sang quan sát tự nhiên trực tiếp, dùng phối cảnh toán học và thực nghiệm.',
        longTermImpact:
          'Đặt nền tảng trực tiếp cho Cách mạng Khoa học thế kỷ XVII và tư tưởng tự do học thuật.',
      },
      sources: [
        'Jacob Burckhardt, "The Civilization of the Renaissance in Italy"',
      ],
      followUpSuggestions: [
        'Gia tộc Medici tại Florence đã bảo trợ nghệ thuật như thế nào để biến Florence thành cái nôi Phục Hưng?',
        'Nghệ thuật vẽ phối cảnh một điểm tụ đã thay đổi cách con người nhìn không gian ra sao?',
      ],
    },
  },
  {
    id: 'q-vn-1975-reunification',
    categoryId: 'vietnam',
    lessonId: 'lesson-vn-dienbienphu',
    difficulty: 'easy',
    eventTitle: 'Ngày Thống nhất Đất nước (30/4/1975)',
    era: 'Thế kỷ XX · 1975',
    question:
      'Quan sát bức ảnh lịch sử tại cổng Dinh Độc Lập trưa ngày 30/4/1975: Chiến dịch quyết định nào đã khép lại cuộc Tổng tiến công và nổi dậy mùa Xuân năm 1975, thu non sông Việt Nam về một mối?',
    options: [
      'Chiến dịch Hồ Chí Minh',
      'Chiến dịch Việt Bắc Thu – Đông',
      'Chiến dịch Biên giới 1950',
      'Khởi nghĩa Yên Thế',
    ],
    correctIndex: 0,
    imageId: 'ART-VN-1975',
    backdropImageId: 'BG-VN-DBP',
    relatedImageId: 'BG-VN-DBP',
    lifelines: {
      documentClue:
        'Chiến dịch cuối cùng mang tên vị lãnh tụ kính yêu của dân tộc, diễn ra thần tốc từ ngày 26/4 đến 11h30 ngày 30/4/1975.',
      chronologyGeoHint:
        'Địa điểm: Trung tâm Sài Gòn (TP. Hồ Chí Minh ngày nay), trưa ngày 30/4/1975.',
    },
    shortExplanation:
      'Chiến dịch Hồ Chí Minh lịch sử (26–30/4/1975) giải phóng hoàn toàn miền Nam, mở ra kỷ nguyên độc lập, thống nhất và đi lên xây dựng đất nước.',
    deepDive: {
      whyCorrect:
        'Sau khi các chiến dịch Tây Nguyên và Huế – Đà Nẵng làm tan rã hệ thống phòng thủ đối phương, Bộ Chính trị quyết định mở Chiến dịch Hồ Chí Minh tiến công từ 5 hướng vào Sài Gòn với phương châm "Thần tốc, táo bạo, bất ngờ, chắc thắng", kết thúc lúc 11h30 ngày 30/4/1975.',
      wrongOptionsContrast:
        'Việt Bắc (1947) và Biên giới (1950) diễn ra trong kháng chiến chống Pháp; Khởi nghĩa Yên Thế diễn ra cuối thế kỷ XIX – đầu XX.',
      causalChain: {
        cause: 'Thế và lực của cách mạng Việt Nam áp đảo sau thắng lợi Tây Nguyên và Huế – Đà Nẵng đầu năm 1975.',
        decisionOrTurningPoint:
          'Bộ Chính trị phát động Chiến dịch Hồ Chí Minh (26–30/4/1975) giải phóng Sài Gòn.',
        longTermImpact:
          'Chấm dứt 30 năm chiến tranh, thống nhất hoàn toàn lãnh thổ Việt Nam.',
      },
      sources: [
        'Bảo tàng Lịch sử Quân sự Việt Nam',
        'Viện Lịch sử Quân sự Việt Nam — Lịch sử Kháng chiến chống Mỹ',
      ],
      followUpSuggestions: [
        'Vì sao Chiến dịch Hồ Chí Minh được triển khai với tốc độ "thần tốc" như vậy trong tháng 4/1975?',
      ],
    },
  },
  {
    id: 'q-vn-hich-tuong-si',
    categoryId: 'figures',
    lessonId: 'lesson-figures-leadership',
    difficulty: 'medium',
    eventTitle: 'Áng văn Chính luận Thời Trần',
    era: 'Nhà Trần · Thế kỷ XIII',
    question:
      'Quan sát bức tranh vị chủ tướng cầm bút thảo văn kiện giữa chiến thuyền rực lửa: Tác phẩm nào do Trần Hưng Đạo viết trước cuộc kháng chiến lần thứ hai (1285) nhằm khơi dậy tinh thần trung quân ái quốc cho binh sĩ?',
    options: [
      'Hịch tướng sĩ (Dụ chư tì tướng hịch văn)',
      'Nam quốc sơn hà',
      'Bình Ngô đại cáo',
      'Chiếu dời đô',
    ],
    correctIndex: 0,
    imageId: 'ART-VN-HICH',
    backdropImageId: 'BG-INK-CAVALRY',
    relatedImageId: 'ART-VN-TRANHUNGDAO',
    lifelines: {
      documentClue:
        'Tác phẩm có câu nổi tiếng: "Ta thường tới bữa quên ăn, nửa đêm vỗ gối, ruột đau như cắt, nước mắt đầm đìa..."',
      chronologyGeoHint:
        'Soạn khoảng năm 1284 trước cuộc kháng chiến chống quân Nguyên – Mông lần thứ 2.',
    },
    shortExplanation:
      'Hịch tướng sĩ là kiệt tác chính luận của Trần Quốc Tuấn nhằm thức tỉnh ý chí tự tôn dân tộc và kỷ luật quân ngũ trước giặc Nguyên – Mông.',
    deepDive: {
      whyCorrect:
        'Trước đạo quân Nguyên – Mông khét tiếng tàn bạo, một số tì tướng nhà Trần từng có tâm lý e ngại hoặc ham hưởng lạc. Hịch tướng sĩ vừa phê phán thẳng thắn, vừa khơi gợi lòng tự hào dân tộc, biến nỗi lo thành quyết tâm "Sát Thát".',
      wrongOptionsContrast:
        'Nam quốc sơn hà gắn với thời Lý (TK XI); Chiếu dời đô do Lý Công Uẩn ban năm 1010; Bình Ngô đại cáo do Nguyễn Trãi soạn năm 1428.',
      causalChain: {
        cause: 'Nguy cơ xâm lược lần hai từ đế quốc Nguyên – Mông tạo tâm lý dao động ở một bộ phận binh sĩ.',
        decisionOrTurningPoint:
          'Trần Hưng Đạo soạn Hịch tướng sĩ và phổ biến Binh thư yếu lược.',
        longTermImpact:
          'Thống nhất ý chí toàn quân, góp phần vào thắng lợi vang dội năm 1285 và 1288.',
      },
      sources: ['Đại Việt Sử ký Toàn thư — Bản kỷ nhà Trần'],
      followUpSuggestions: [
        'Vì sao câu văn trong Hịch tướng sĩ lại có sức lay động mạnh mẽ hơn mệnh lệnh hành chính thông thường?',
      ],
    },
  },
  {
    id: 'q-rm-forum-civic',
    categoryId: 'rome',
    lessonId: 'lesson-rome-empire',
    difficulty: 'easy',
    eventTitle: 'Trung tâm Đô thị Cổ đại Rome',
    era: 'Đế chế La Mã · TK I – II SCN',
    question:
      'Quan sát bức tranh toàn cảnh Quảng trường Forum Romanum với đền đài, khải hoàn môn và quân đoàn Legion: Khu vực này giữ vai trò gì trong đời sống đế chế?',
    options: [
      'Trái tim chính trị, pháp luật, tôn giáo và thương mại của thành Rome và toàn đế chế',
      'Khu rừng săn bắn hoang dã ngoài biên giới phía Bắc',
      'Cảng biển đóng tàu hơi nước thời Cách mạng Công nghiệp',
      'Nơi chôn cất các Pharaoh Ai Cập cổ đại',
    ],
    correctIndex: 0,
    imageId: 'ART-ROME-FORUM',
    backdropImageId: 'BG-ANCIENT-CHARIOT',
    relatedImageId: 'PLATE-RM-COLOSSEUM',
    lifelines: {
      documentClue:
        'Đây là nơi đặt Viện Nguyên lão (Curia), diễn đàn diễn thuyết (Rostra), các đền thờ và ngân khố nhà nước La Mã.',
      chronologyGeoHint:
        'Nằm tại thung lũng giữa đồi Palatine và đồi Capitoline ở trung tâm thành Rome.',
    },
    shortExplanation:
      'Forum Romanum là trung tâm hành chính, xét xử, buôn bán và nghi lễ công cộng quan trọng bậc nhất của thế giới La Mã.',
    deepDive: {
      whyCorrect:
        'Mọi đạo luật quan trọng, bài diễn văn tranh cử, nghi lễ mừng công của quân đoàn chiến thắng và giao dịch ngân hàng tại Rome đều diễn ra quanh quảng trường Forum Romanum.',
      wrongOptionsContrast:
        'Tàu hơi nước ra đời thế kỷ XVIII–XIX; nơi an nghỉ của các Pharaoh là Ai Cập cổ đại.',
      causalChain: {
        cause: 'Vùng trũng giữa các ngọn đồi thành Rome được thoát nước nhờ cống ngầm Cloaca Maxima.',
        decisionOrTurningPoint:
          'Quy hoạch Forum làm không gian công cộng chung kết nối Viện Nguyên lão, đền thờ và chợ.',
        longTermImpact:
          'Trở thành hình mẫu cho quảng trường trung tâm (plaza/civic center) tại nhiều đô thị phương Tây.',
      },
      sources: ['Mary Beard, "SPQR: A History of Ancient Rome"'],
      followUpSuggestions: [
        'Chữ viết tắt "SPQR" trên quân kỳ La Mã có ý nghĩa là gì?',
      ],
    },
  },
  {
    id: 'q-rev-napoleon-code',
    categoryId: 'revolutions',
    lessonId: 'lesson-revolutions-industrial',
    difficulty: 'medium',
    eventTitle: 'Thời đại Napoléon & Luật pháp Hiện đại',
    era: 'Đầu thế kỷ XIX (1804 – 1815)',
    question:
      'Quan sát chân dung Napoleon Bonaparte những năm cuối đời trên đảo Saint Helena: Bên cạnh tài thao lược quân sự, di sản thể chế lâu bền nhất của ông đối với châu Âu và thế giới là gì?',
    options: [
      'Bộ luật Dân sự Napoléon (1804) khẳng định quyền bình đẳng trước pháp luật và bảo vệ quyền sở hữu cá nhân',
      'Khôi phục hoàn toàn chế độ nông nô phong kiến trung cổ',
      'Phát minh ra máy in chữ rời kim loại',
      'Thiết lập hệ thống tàu điện ngầm đầu tiên tại châu Mỹ',
    ],
    correctIndex: 0,
    imageId: 'ART-NAPOLEON-EXILE',
    backdropImageId: 'BG-DAWN-SKY',
    relatedImageId: 'ART-RENAISSANCE-INDUSTRIAL',
    lifelines: {
      documentClue:
        'Chính Napoleon từng tự hào nhận xét lúc cuối đời: di sản trường tồn nhất của ông không phải 40 trận thắng, mà là bộ luật dân sự ban hành năm 1804.',
      chronologyGeoHint:
        'Nước Pháp hậu Cách mạng 1789, đầu thế kỷ XIX.',
    },
    shortExplanation:
      'Bộ luật Dân sự 1804 (Code Napoléon) hệ thống hóa nhiều thành quả của Cách mạng Pháp về bình đẳng pháp lý và trở thành nền tảng cho luật dân sự nhiều nước.',
    deepDive: {
      whyCorrect:
        'Trước 1789, nước Pháp tồn tại hàng trăm tập quán pháp địa phương rối rắm và đặc quyền đẳng cấp. Bộ luật 1804 thống nhất pháp luật toàn quốc, xóa bỏ đặc quyền phong kiến và đảm bảo quyền sở hữu tư nhân — ảnh hưởng sâu rộng sang nhiều quốc gia châu Âu, Mỹ Latinh và cả châu Á.',
      wrongOptionsContrast:
        'Máy in thuộc thế kỷ XV (Gutenberg); Bộ luật Napoléon trái lại xóa bỏ tàn dư nông nô phong kiến ở những vùng ông kiểm soát.',
      causalChain: {
        cause: 'Nhu cầu ổn định trật tự xã hội và hệ thống hóa thành quả Cách mạng Pháp 1789.',
        decisionOrTurningPoint:
          'Năm 1804, ban hành Bộ luật Dân sự thống nhất trên toàn lãnh thổ Pháp.',
        longTermImpact:
          'Đặt nền móng cho hệ thống Dân luật (Civil Law) phổ biến nhất thế giới ngày nay.',
      },
      sources: ['Andrew Roberts, "Napoleon: A Life", Viking (2014)'],
      followUpSuggestions: [
        'Vì sao Bộ luật Napoléon vẫn có ảnh hưởng đến hệ thống pháp luật của nhiều nước ngoài châu Âu?',
      ],
    },
  },
  {
    id: 'q-asia-india-ganges',
    categoryId: 'china',
    lessonId: 'lesson-china-silkroad',
    difficulty: 'easy',
    eventTitle: 'Văn minh Sông Ấn – Sông Hằng',
    era: 'Cổ – Trung đại · Nam Á',
    question:
      'Quan sát quần thể đền đài cổ kính bên bờ sông Hằng: Đóng góp khoa học vĩ đại nào của cư dân Ấn Độ cổ đại vẫn đang được cả nhân loại sử dụng hằng ngày trong toán học và công nghệ?',
    options: [
      'Hệ thống 10 chữ số thập phân (bao gồm phát minh ra số 0)',
      'Động cơ hơi nước đốt than đá',
      'Thức cột đá cẩm thạch Doric',
      'Chữ viết tượng hình trên giấy cói Papyrus',
    ],
    correctIndex: 0,
    imageId: 'ART-INDIA-GANGES',
    backdropImageId: 'BG-DAWN-SKY',
    relatedImageId: 'MAP-CN-SILKROAD',
    lifelines: {
      documentClue:
        'Các nhà toán học Ả Rập sau này tiếp thu ký hiệu thập phân này từ Ấn Độ rồi truyền sang châu Âu (nên hay gọi là chữ số Ả Rập – Ấn Độ).',
      chronologyGeoHint:
        'Khoảng thế kỷ V – VII SCN (thời Gupta với nhà toán học Aryabhata và Brahmagupta).',
    },
    shortExplanation:
      'Người Ấn Độ cổ đại sáng tạo hệ đếm thập phân kèm chữ số 0 (Shunya), tạo cuộc cách mạng cho phép tính đại số, thiên văn và khoa học máy tính sau này.',
    deepDive: {
      whyCorrect:
        'Trước khi có ký hiệu số 0 và hệ vị trí thập phân, việc cộng trừ nhân chia bằng số La Mã cực kỳ phức tạp. Các học giả Ấn Độ như Aryabhata và Brahmagupta đã chuẩn hóa phép tính với số 0, sau đó lan qua thế giới Hồi giáo (Al-Khwarizmi) vào châu Âu.',
      wrongOptionsContrast:
        'Động cơ hơi nước là phát minh ở Anh (TK XVIII); cột Doric thuộc Hy Lạp; giấy Papyrus thuộc Ai Cập cổ đại.',
      causalChain: {
        cause: 'Nhu cầu tính toán thiên văn, lịch pháp và thương mại phát triển tại lưu vực sông Hằng – sông Ấn.',
        decisionOrTurningPoint:
          'Sáng tạo hệ ký hiệu thập phân 0–9 có giá trị theo vị trí hàng đơn vị, chục, trăm.',
        longTermImpact:
          'Trở thành ngôn ngữ số học chung của toàn nhân loại ngày nay.',
      },
      sources: ['Georges Ifrah, "The Universal History of Numbers"'],
      followUpSuggestions: [
        'Vì sao chữ số Ấn Độ khi truyền sang phương Tây lại thường được gọi là "chữ số Ả Rập"?',
      ],
    },
  },
  {
    id: 'q-eu-world-map-terra',
    categoryId: 'inventions',
    lessonId: 'lesson-europe-inventions',
    difficulty: 'medium',
    eventTitle: 'Bản đồ Cổ & Kỹ nguyên Đại dương',
    era: 'Thế kỷ XVI – XVII',
    question:
      'Quan sát tấm bản đồ cổ ghi dòng chữ "Terra Incognita" (Vùng đất chưa biết): Thiết bị hàng hải nào giúp thủy thủ đo góc Mặt Trời hoặc Sao Bắc Đẩu để xác định vĩ độ giữa đại dương mênh mông?',
    options: [
      'Thước đo thiên văn Astrolabe (hoặc thước Tứ phân / Sextant)',
      'Máy in chữ rời kim loại',
      'Đầu máy xe lửa hơi nước',
      'Trống đồng đúc khuôn hai mang',
    ],
    correctIndex: 0,
    imageId: 'ART-WORLD-MAP',
    backdropImageId: 'BG-SEA-WAVE',
    relatedImageId: 'ART-RENAISSANCE-INDUSTRIAL',
    lifelines: {
      documentClue:
        'Dụng cụ bằng đồng có đĩa chia độ và kim ngắm sao, được các nhà thiên văn thế giới Hồi giáo hoàn thiện trước khi phổ biến tại Bồ Đào Nha và Tây Ban Nha.',
      chronologyGeoHint:
        'Sử dụng song song với la bàn từ tính trên các con tàu vượt Đại Tây Dương thế kỷ XV–XVI.',
    },
    shortExplanation:
      'Thước Astrolabe cho phép thủy thủ đo độ cao của thiên thể so với đường chân trời để tính vĩ độ, kết hợp cùng la bàn chỉ hướng mở đường vẽ lại bản đồ thế giới.',
    deepDive: {
      whyCorrect:
        'Trên biển khơi không có mốc đất liền, nếu chỉ có la bàn mới biết hướng đi mà chưa biết vị trí Bắc–Nam (vĩ độ). Nhờ thước Astrolabe đo góc sao Bắc Đẩu hoặc Mặt Trời lúc chính ngọ, các hoa tiêu định vị được vĩ độ chính xác hơn hẳn.',
      wrongOptionsContrast:
        'Máy in dùng nhân bản sách; đầu máy hơi nước xuất hiện thế kỷ XIX; trống đồng thuộc văn minh Đông Sơn.',
      causalChain: {
        cause: 'Tàu châu Âu bắt đầu rời vùng ven bờ Địa Trung Hải để vượt ra giữa Đại Tây Dương rộng lớn.',
        decisionOrTurningPoint:
          'Ứng dụng la bàn từ tính và thước Astrolabe trong hàng hải viễn dương.',
        longTermImpact:
          'Thay thế dần các vùng "Terra Incognita" trên bản đồ bằng hình hài chính xác của các lục địa.',
      },
      sources: ['British Library Cartographic Collections'],
      followUpSuggestions: [
        'Sau vĩ độ, các nhà khoa học phải mất thêm bao lâu mới giải được bài toán xác định kinh độ trên biển?',
      ],
    },
  },
  {
    id: 'q-vn-haibatrung-40',
    categoryId: 'vietnam',
    lessonId: 'lesson-vn-dongson',
    difficulty: 'easy',
    eventTitle: 'Khởi nghĩa Hai Bà Trưng (Năm 40 SCN)',
    era: 'Thế kỷ I SCN',
    question:
      'Quan sát bức tranh tái hiện hai nữ anh hùng cưỡi voi chiến trước mặt Trống đồng Đông Sơn: Cuộc khởi nghĩa năm 40 SCN do Hai Bà Trưng lãnh đạo nhằm mục tiêu lịch sử nào?',
    options: [
      'Đánh đuổi chính quyền đô hộ nhà Đông Hán, khôi phục nền tự chủ của người Việt',
      'Ký kết hòa ước giao thương trên Con đường Tơ lụa với Đế chế La Mã',
      'Xây dựng tuyến đường sắt hơi nước đầu tiên tại Đông Nam Á',
      'Mở cuộc viễn chinh vượt Đại Tây Dương tìm châu Mỹ',
    ],
    correctIndex: 0,
    imageId: 'ART-VN-HAIBATRUNG',
    backdropImageId: 'BG-DAWN-SKY',
    relatedImageId: 'PLATE-VN-DONGSON',
    lifelines: {
      documentClue:
        'Hai chị em Trưng Trắc và Trưng Nhị dựng cờ khởi nghĩa ở cửa sông Hát (Mê Linh), được nhân dân 65 thành Giao Chỉ hưởng ứng.',
      chronologyGeoHint:
        'Năm 40 SCN tại vùng đồng bằng Bắc Bộ (Mê Linh – Cổ Loa – Luy Lâu).',
    },
    shortExplanation:
      'Năm 40 SCN, Trưng Trắc và Trưng Nhị lãnh đạo cuộc khởi nghĩa thắng lợi, đánh đuổi Thái thú Tô Định và lập quốc đóng đô ở Mê Linh.',
    deepDive: {
      whyCorrect:
        'Cuộc khởi nghĩa Hai Bà Trưng là cuộc khởi nghĩa quy mô lớn đầu tiên chống ách Bắc thuộc, khẳng định ý chí độc lập và vị thế đặc biệt của phụ nữ Việt Nam trong lịch sử dựng nước và giữ nước.',
      wrongOptionsContrast:
        'Con đường Tơ lụa do nhà Hán và Trung Á thiết lập; đường sắt hơi nước và thám hiểm Đại Tây Dương diễn ra ở châu Âu thế kỷ XV–XIX.',
      causalChain: {
        cause: 'Chính sách bóc lột hà khắc và đồng hóa của chính quyền đô hộ Đông Hán ở Giao Chỉ.',
        decisionOrTurningPoint:
          'Trưng Trắc cùng em gái Trưng Nhị tập hợp hào kiệt bốn phương phất cờ khởi nghĩa mùa xuân năm 40 SCN.',
        longTermImpact:
          'Mở đầu truyền thống bất khuất chống ngoại xâm suốt thời kỳ Bắc thuộc của dân tộc Việt Nam.',
      },
      sources: ['Đại Việt Sử ký Toàn thư', 'Di tích Đền Hai Bà Trưng Mê Linh'],
      followUpSuggestions: [
        'Vì sao biểu tượng Trống đồng Đông Sơn luôn gắn liền với khí thế của cuộc khởi nghĩa Hai Bà Trưng?',
      ],
    },
  },
  {
    id: 'q-gr-alexander-hellenism',
    categoryId: 'greece',
    lessonId: 'lesson-greece-athens',
    difficulty: 'medium',
    eventTitle: 'Alexander Đại Đế & Kỷ nguyên Hy Lạp Hóa',
    era: '334 – 323 TCN',
    question:
      'Quan sát chân dung Alexander Đại Đế cưỡi chiến mã Bucephalus: Hệ quả văn hóa lớn nhất từ các cuộc viễn chinh của ông trải dài từ Hy Lạp qua Ba Tư đến tận lưu vực sông Ấn là gì?',
    options: [
      'Hình thành nền văn hóa Hy Lạp hóa (Hellenistic) giao thoa sâu rộng giữa văn minh Hy Lạp và Phương Đông',
      'Xóa bỏ hoàn toàn chữ viết và thương mại tại vùng Địa Trung Hải',
      'Thống nhất toàn bộ châu Mỹ dưới quyền Đế chế Macedonia',
      'Khởi phát Cách mạng Công nghiệp dựa trên máy hơi nước',
    ],
    correctIndex: 0,
    imageId: 'ART-ALEXANDER-GREAT',
    backdropImageId: 'BG-ANCIENT-CHARIOT',
    relatedImageId: 'PLATE-GR-PARTHENON',
    lifelines: {
      documentClue:
        'Thành phố Alexandria tại Ai Cập trở thành trung tâm học thuật lớn nhất Địa Trung Hải với Thư viện Alexandria nổi tiếng.',
      chronologyGeoHint:
        'Thế kỷ IV TCN (334–323 TCN), từ Macedonia qua Tiểu Á, Ai Cập, Lưỡng Hà tới Tây Bắc Ấn Độ.',
    },
    shortExplanation:
      'Cuộc viễn chinh của Alexander Đại Đế tạo nên kỷ nguyên Hy Lạp hóa (Hellenistic), kết nối tri thức toán học, kiến trúc và triết học giữa Địa Trung Hải, Ba Tư, Ai Cập và Ấn Độ.',
    deepDive: {
      whyCorrect:
        'Sau chiến thắng trước Đế chế Ba Tư Achaemenid, hàng chục đô thị mang tên Alexandria được lập nên, thúc đẩy giao lưu ngôn ngữ Hy Lạp, khoa học tự nhiên (Euclid, Archimedes) và nghệ thuật điêu khắc xuyên lục địa.',
      wrongOptionsContrast:
        'Thương mại Địa Trung Hải trái lại tăng mạnh nhờ thống nhất tiền tệ và đô thị; châu Mỹ và máy hơi nước thuộc những thời kỳ rất xa sau.',
      causalChain: {
        cause: 'Liên minh thành bang Hy Lạp – Macedonia bước vào cuộc viễn chinh phương Đông năm 334 TCN.',
        decisionOrTurningPoint:
          'Xây dựng mạng lưới đô thị học thuật như Alexandria và khuyến khích giao lưu văn hóa Đông – Tây.',
        longTermImpact:
          'Đặt nền tảng khoa học và văn hóa Hy Lạp hóa kéo dài nhiều thế kỷ trước khi La Mã kế thừa.',
      },
      sources: ['Arrian, "Anabasis of Alexander"', 'UNESCO Alexandria Archaeological Heritage'],
      followUpSuggestions: [
        'Thư viện Alexandria cổ đại đã đóng góp gì cho thiên văn học và địa lý học cổ đại?',
      ],
    },
  },
  {
    id: 'q-eu-sistine-renaissance',
    categoryId: 'europe',
    lessonId: 'lesson-europe-inventions',
    difficulty: 'medium',
    eventTitle: 'Bích họa Nhà nguyện Sistine · Thời Phục Hưng Ý',
    era: '1508 – 1512',
    question:
      'Tác phẩm bích họa "Chúa Tạo dựng Adam" trên trần Nhà nguyện Sistine phản ánh tinh thần cốt lõi nào của thời kỳ Phục Hưng (Renaissance) tại Ý?',
    options: [
      'Nghiên cứu chuẩn xác giải phẫu học con người, tỷ lệ phối cảnh và đề cao giá trị Nhân văn (Humanism)',
      'Tuyệt đối cấm vẽ cơ thể người và chỉ dùng họa tiết hình học trừu tượng',
      'Kỹ thuật in ảnh kỹ thuật số phát minh vào thế kỷ XX',
      'Nghệ thuật đúc trống đồng của cư dân Đông Sơn',
    ],
    correctIndex: 0,
    imageId: 'ART-SISTINE-ADAM',
    backdropImageId: 'ART-EU-BAROQUE-CEILING',
    relatedImageId: 'PLATE-EU-FLORENCE',
    lifelines: {
      documentClue:
        'Tác giả của kiệt tác bích họa này là danh họa – nhà điêu khắc Michelangelo Buonarroti, cùng thời với Leonardo da Vinci.',
      chronologyGeoHint:
        'Hoàn thành khoảng 1508–1512 tại Rome (Vatican) trong giai đoạn Phục Hưng Đỉnh cao.',
    },
    shortExplanation:
      'Michelangelo kết hợp nghiên cứu giải phẫu học thực nghiệm với cảm hứng điêu khắc Hy – La cổ đại, tôn vinh vẻ đẹp và trí tuệ con người trong tinh thần Nhân văn Phục Hưng.',
    deepDive: {
      whyCorrect:
        'Khác với hội họa phẳng thời Trung cổ, các danh họa Phục Hưng Ý như Michelangelo và Leonardo da Vinci trực tiếp nghiên cứu giải phẫu, cơ bắp và luật phối cảnh ba chiều để khắc họa con người sống động, đầy khí phách.',
      wrongOptionsContrast:
        'Phục Hưng không cấm vẽ con người mà đặt con người ở trung tâm sáng tạo; nhiếp ảnh kỹ thuật số và đúc trống đồng hoàn toàn khác thời đại.',
      causalChain: {
        cause: 'Chủ nghĩa Nhân văn Phục Hưng tái khám phá di sản triết học, điêu khắc Hy Lạp – La Mã cổ đại.',
        decisionOrTurningPoint:
          'Michelangelo trực tiếp thực hiện trần bích họa Nhà nguyện Sistine bằng kỹ thuật fresco ướt bền màu.',
        longTermImpact:
          'Trở thành chuẩn mực đỉnh cao của nghệ thuật phương Tây và giải phẫu mỹ thuật.',
      },
      sources: ['Musei Vaticani — Cappella Sistina Archive'],
      followUpSuggestions: [
        'Kỹ thuật vẽ bích họa tươi (buon fresco) đòi hỏi họa sĩ phải làm việc chính xác như thế nào?',
      ],
    },
  },
  {
    id: 'q-rev-enlightenment-salon',
    categoryId: 'revolutions',
    lessonId: 'lesson-revolutions-modern',
    difficulty: 'hard',
    eventTitle: 'Phòng khách Khai sáng & Tiền đề Cách mạng Pháp (TK XVIII)',
    era: 'Thế kỷ XVIII',
    question:
      'Trong bức tranh phòng khách châu Âu thế kỷ XVIII, trào lưu triết học nào đã nảy nở mạnh mẽ tại các salon tri thức để đặt nền tảng lý luận cho Cách mạng Pháp 1789 và Tuyên ngôn Nhân quyền?',
    options: [
      'Phong trào Triết học Ánh sáng (Enlightenment) với Montesquieu, Voltaire và Jean-Jacques Rousseau',
      'Chế độ phong kiến khép kín Sakoku thời Mạc phủ Edo Nhật Bản',
      'Học thuyết chiến tranh bằng chiến xa thời Đồ đồng',
      'Luật Hammurabi khắc trên bia đá Lưỡng Hà',
    ],
    correctIndex: 0,
    imageId: 'ART-EU-SALON',
    backdropImageId: 'ART-NAPOLEON-EXILE',
    relatedImageId: 'ART-CLASSICAL-HERITAGE',
    lifelines: {
      documentClue:
        'Các nhà tư tưởng này phê phán chế độ quân chủ chuyên chế, đề xuất tam quyền phân lập và chủ quyền thuộc về nhân dân.',
      chronologyGeoHint:
        'Thế kỷ XVIII tại Paris và các kinh đô châu Âu trước năm 1789.',
    },
    shortExplanation:
      'Phong trào Ánh sáng (Enlightenment) thế kỷ XVIII đề cao lý trí, quyền tự do bình đẳng công dân và nguyên tắc phân chia quyền lực, trực tiếp châm ngòi cho các cuộc cách mạng dân chủ cận đại.',
    deepDive: {
      whyCorrect:
        'Tại các salon tri thức và thông qua Bách khoa toàn thư (Encyclopédie), tư tưởng của Montesquieu ("Tinh thần pháp luật"), Voltaire và Rousseau ("Khế ước xã hội") đã thức tỉnh công luận về quyền tự nhiên của con người.',
      wrongOptionsContrast:
        'Sakoku thuộc Nhật Bản; chiến xa cổ đại thuộc thiên niên kỷ II TCN; Bộ luật Hammurabi thuộc Lưỡng Hà cổ đại (TK XVIII TCN).',
      causalChain: {
        cause: 'Mâu thuẫn gay gắt giữa chế độ đẳng cấp phong kiến chuyên chế (Chế độ cũ) với tầng lớp tư sản và nhân dân.',
        decisionOrTurningPoint:
          'Sự lan tỏa của Triết học Ánh sáng qua sách báo và các salon thảo luận thế kỷ XVIII.',
        longTermImpact:
          'Dẫn tới Cách mạng Pháp 1789 và Tuyên ngôn Nhân quyền – Dân quyền vang dội toàn cầu.',
      },
      sources: ['Georges Lefebvre, "The Coming of the French Revolution"'],
      followUpSuggestions: [
        'Học thuyết "Tam quyền phân lập" của Montesquieu được vận dụng thế nào trong các hiến pháp hiện đại?',
      ],
    },
  },
];
