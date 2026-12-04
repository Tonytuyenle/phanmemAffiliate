/* Bài giảng chi tiết và giáo án — Học viện đào tạo Vũ Gia.
   LESSON[id]: nội dung bài giảng, id = <module><l><số thứ tự bài, từ 0>.
   PLAN[module]: giáo án cho giảng viên. */
window.LESSON = {

/* ================= MODULE 1 ================= */
m1l0: `
<h5>Giảng giải</h5>
<p>Trong mô hình affiliate có ba bên. <b>Nhà bán</b> sở hữu sản phẩm, lo kho hàng, đóng gói và giao hàng. <b>Creator</b> (người làm affiliate, chính là học viên) làm nội dung để giới thiệu sản phẩm. <b>Người mua</b> xem nội dung và đặt hàng ngay trong TikTok. TikTok Shop đứng giữa: giữ tiền của người mua, trả tiền hàng cho nhà bán và trả hoa hồng cho creator.</p>
<p>Điểm quan trọng nhất học viên cần nhớ: creator <b>không chạm vào hàng và không chạm vào tiền hàng</b>. Công việc của creator chỉ có một: làm cho người xem tin và muốn mua. Vì vậy toàn bộ khóa học xoay quanh hai năng lực: chọn đúng sản phẩm và làm nội dung bán được.</p>
<p>Hoa hồng không về ngay khi khách bấm mua. Đơn phải được giao thành công, và hết thời hạn khách có thể trả hàng, thì hoa hồng mới được xác nhận. Vì thế số tiền "dự kiến" và số tiền "đã thanh toán" trong trang hoa hồng thường khác nhau. Học viên cần hiểu điều này để không hoang mang khi thấy số tiền thay đổi.</p>
<div class="ex"><b>Ví dụ minh họa</b> (số liệu giả định để tính): Lan gắn giỏ một nồi chiên giá 890.000đ, hoa hồng 8%. Video bán được 10 đơn, trong đó 1 đơn bị hoàn. Hoa hồng Lan thực nhận ≈ 9 × 890.000 × 8% = 640.800đ, chưa trừ thuế và các khoản khấu trừ (nếu có).</div>
<h5>Lỗi thường gặp</h5>
<ul><li>Tưởng hoa hồng về ngay khi khách đặt, nên tính sai thu nhập.</li><li>Hứa quá công dụng để chốt đơn, khiến đơn bị hoàn và mất luôn hoa hồng.</li><li>Nghĩ affiliate là "đăng link là có tiền", bỏ qua khâu làm nội dung.</li></ul>
<h5>Thực hành tại lớp</h5>
<p>Từng học viên vẽ sơ đồ ba bên (nhà bán, creator, người mua) lên giấy, rồi tự tính hoa hồng cho một sản phẩm họ hay mua, với 20 đơn và 2 đơn hoàn.</p>`,

m1l1: `
<h5>Giảng giải</h5>
<p>Để gắn giỏ hàng, tài khoản phải đáp ứng điều kiện của TikTok Shop tại thời điểm đăng ký. Thường gồm: đủ 18 tuổi, tài khoản cá nhân hoặc doanh nghiệp đã xác minh danh tính, không có vi phạm nghiêm trọng, và đạt số người theo dõi tối thiểu. Các ngưỡng này TikTok thay đổi theo từng giai đoạn và từng chương trình, nên <b>giảng viên luôn mở ứng dụng kiểm tra trực tiếp trước buổi học</b> rồi ghi con số lên bảng.</p>
<p>Đường vào thường gặp: mở TikTok, vào Hồ sơ, mở menu, tìm mục TikTok Shop hoặc Trung tâm nhà sáng tạo, chọn tham gia affiliate. Tên mục có thể đổi theo phiên bản ứng dụng, nên dạy học viên cách tìm bằng thanh tìm kiếm trong phần cài đặt thay vì học thuộc vị trí nút.</p>
<p>Nếu tài khoản chưa đủ follower, học viên vẫn làm được mọi việc khác trong khóa học: chọn ngách, nuôi kênh, luyện quay video. Đó chính là nội dung tuần 1 của lộ trình.</p>
<h5>Hồ sơ cần chuẩn bị</h5>
<ul><li>Căn cước công dân còn hạn để xác minh danh tính.</li><li>Tài khoản ngân hàng đứng tên chính chủ để nhận hoa hồng.</li><li>Số điện thoại và email đang dùng được.</li></ul>
<h5>Lỗi thường gặp</h5>
<ul><li>Mua tài khoản có sẵn follower: rủi ro bị khóa và không xác minh được chính chủ.</li><li>Dùng tài khoản ngân hàng của người khác, sau này khó nhận tiền và khó kê khai thuế.</li><li>Mở nhiều tài khoản trên cùng một điện thoại khi đang nuôi kênh.</li></ul>
<h5>Thực hành tại lớp</h5>
<p>Học viên mở ứng dụng, tìm đến mục affiliate, chụp màn hình trạng thái điều kiện của mình và ghi rõ còn thiếu điều kiện nào.</p>`,

m1l2: `
<h5>Giảng giải</h5>
<p><b>Hoa hồng mở</b> là mức nhà bán công khai cho mọi creator đủ điều kiện. Học viên chỉ cần thêm sản phẩm vào phòng trưng bày là được hưởng. Đây là lựa chọn của người mới vì không cần ai duyệt.</p>
<p><b>Hoa hồng mục tiêu</b> là lời mời riêng nhà bán gửi cho từng creator, thường cao hơn mức mở, đôi khi kèm mẫu miễn phí. Nhà bán gửi lời mời khi thấy kênh đúng ngách và có video bán tốt. Vì vậy cách nhanh nhất để được hoa hồng mục tiêu là có vài video ra đơn với hoa hồng mở trước.</p>
<p><b>Chiến dịch của sàn</b> diễn ra theo các đợt sale lớn (ngày đôi như 9.9, 11.11, 12.12). Sàn hoặc nhà bán thưởng thêm hoa hồng, hoặc trợ giá khiến sản phẩm dễ bán hơn. Học viên nên lên kế hoạch nội dung trước các đợt này 1–2 tuần.</p>
<div class="ex"><b>Ví dụ:</b> Sản phẩm A có hoa hồng mở 10%. Sau khi Minh có 3 video bán tốt sản phẩm A, nhà bán mời Minh vào kế hoạch mục tiêu 15% và gửi thêm 2 mẫu mới. Đó là kết quả của việc làm tốt với hoa hồng mở trước.</div>
<h5>Lỗi thường gặp</h5>
<ul><li>Chỉ chọn sản phẩm có hoa hồng cao nhất mà bỏ qua chất lượng sản phẩm.</li><li>Nhắn tin xin hoa hồng mục tiêu khi kênh chưa có video nào.</li></ul>
<h5>Thực hành tại lớp</h5>
<p>Mỗi nhóm tìm 3 sản phẩm cùng loại, so sánh mức hoa hồng, giá và đánh giá shop, rồi chọn một sản phẩm và giải thích vì sao không chọn cái hoa hồng cao nhất (nếu có).</p>`,

m1l3: `
<h5>Giảng giải</h5>
<p>Thuật ngữ là ngôn ngữ chung để đọc trang số liệu và trao đổi với nhà bán. Giảng viên nên dạy theo cách gắn mỗi thuật ngữ với một câu hỏi thực tế:</p>
<ul>
<li><b>GMV:</b> "Video này tạo ra bao nhiêu tiền hàng?" Hoa hồng được tính trên giá trị đơn thành công, không phải toàn bộ GMV.</li>
<li><b>CTR (tỷ lệ bấm):</b> "100 người xem thì bao nhiêu người bấm vào sản phẩm?" CTR thấp nghĩa là video chưa khiến người xem tò mò về sản phẩm.</li>
<li><b>CR (tỷ lệ chuyển đổi):</b> "100 người bấm vào thì bao nhiêu người mua?" CR thấp thường do giá, ảnh sản phẩm hoặc đánh giá shop.</li>
<li><b>Tỷ lệ xem hết:</b> "Người xem ở lại đến cuối bao nhiêu phần trăm?" Đây là thước đo chất lượng hook và nhịp video.</li>
<li><b>Phòng trưng bày:</b> "Cửa hàng mini" trên trang cá nhân, nơi người xem lướt xem mọi sản phẩm bạn giới thiệu.</li>
<li><b>Mẫu thử:</b> Sản phẩm nhà bán gửi để creator dùng và quay. Nhận mẫu là có cam kết đăng video.</li>
</ul>
<div class="ex"><b>Bài tính nhanh:</b> Video có 10.000 lượt xem, 300 lượt bấm sản phẩm, 15 đơn. CTR = 300 / 10.000 = 3%. CR = 15 / 300 = 5%.</div>
<h5>Lỗi thường gặp</h5>
<ul><li>Chỉ nhìn lượt xem để đánh giá video, bỏ qua CTR và số đơn.</li><li>Nhầm GMV với hoa hồng.</li></ul>
<h5>Thực hành tại lớp</h5>
<p>Giảng viên đưa 3 bộ số liệu, học viên tự tính CTR và CR, rồi nói video nào yếu ở khâu nào.</p>`,

/* ================= MODULE 2 ================= */
m2l0: `
<h5>Giảng giải</h5>
<p>Ngách là nhóm người xem và nhóm sản phẩm mà kênh tập trung vào. TikTok phân phối video cho những người từng quan tâm nội dung tương tự. Kênh đăng lung tung nhiều chủ đề thì thuật toán không biết nên gửi video cho ai, và người xem cũng không có lý do để theo dõi.</p>
<p>Chọn ngách bằng cách chấm điểm, không chọn theo cảm hứng. Dùng 4 câu hỏi trong phần tóm tắt, mỗi câu 1–5 điểm. Ngách tốt cho người mới thường có tổng từ 15/20 trở lên. Câu hỏi 1 (hứng thú lâu dài) quan trọng nhất: affiliate cần làm đều đặn nhiều tháng, ngách mình chán sẽ bỏ giữa chừng.</p>
<div class="ex"><b>Ví dụ bảng chấm:</b><br>Gia dụng tiện ích: hứng thú 4, hàng nhiều 5, dễ quay 5, mua lặp lại 3 → 17.<br>Thời trang nam: hứng thú 2, hàng nhiều 5, dễ quay 4, mua lặp lại 4 → 15.<br>Đồ công nghệ cao cấp: hứng thú 5, hàng nhiều 3, dễ quay 3, mua lặp lại 2 → 13.<br>→ Chọn gia dụng tiện ích.</div>
<p>Ngách hẹp tốt hơn ngách rộng ở giai đoạn đầu. "Đồ gia dụng cho phòng trọ sinh viên" dễ tạo dấu ấn hơn "đồ gia dụng". Khi kênh lớn, có thể mở rộng dần.</p>
<h5>Lỗi thường gặp</h5>
<ul><li>Chọn ngách chỉ vì nghe nói "đang hot".</li><li>Đổi ngách sau 1 tuần vì video chưa nhiều view.</li><li>Chọn ngách rủi ro cao (thực phẩm chức năng, thuốc) khi chưa hiểu chính sách.</li></ul>
<h5>Thực hành tại lớp</h5>
<p>Mỗi học viên liệt kê 3–5 ngách, chấm điểm theo bảng, trình bày ngách đã chọn trong 1 phút trước lớp.</p>`,

m2l1: `
<h5>Giảng giải</h5>
<p>Định vị trả lời ba câu: kênh dành cho ai, giúp họ được gì, và bằng cách nào khác người khác. Câu định vị không đăng lên đâu cả, nó là kim chỉ nam để mỗi lần làm video, học viên tự hỏi "video này có đúng định vị không?".</p>
<p>"Cách thể hiện" là phần tạo khác biệt. Cùng bán đồ gia dụng, có kênh chuyên "test thật, nói thật cả nhược điểm", có kênh chuyên "mẹo nhà gọn trong 30 giây", có kênh "so sánh giá rẻ với hàng đắt". Người xem nhớ kênh nhờ phần này.</p>
<div class="ex"><b>Ví dụ câu định vị tốt và chưa tốt:</b><br>Chưa tốt: "Kênh review đồ đẹp giá rẻ." (ai cũng nói được)<br>Tốt: "Kênh của Hùng giúp nam sinh viên ở trọ ăn uống tiết kiệm bằng các món đồ bếp dưới 300.000đ, nấu thử ngay trong phòng trọ 12m²."</div>
<p>Từ câu định vị, học viên rút ra 3 trụ nội dung. Ví dụ với kênh của Hùng: (1) nấu thử món nhanh bằng đồ bếp mini, (2) so sánh 2 món đồ cùng công dụng, (3) mẹo sắp xếp bếp phòng trọ. Mỗi video đăng lên thuộc một trong ba trụ.</p>
<h5>Lỗi thường gặp</h5>
<ul><li>Định vị quá chung chung, không có "cách thể hiện".</li><li>Định vị theo sản phẩm thay vì theo người xem.</li></ul>
<h5>Thực hành tại lớp</h5>
<p>Viết câu định vị theo mẫu, đổi chéo cho bạn bên cạnh góp ý, sửa lại, rồi viết 3 trụ nội dung.</p>`,

m2l2: `
<h5>Giảng giải</h5>
<p>Hồ sơ kênh là "mặt tiền cửa hàng". Người xem thấy một video hay, bấm vào hồ sơ, và quyết định theo dõi trong vài giây. Hồ sơ phải trả lời ngay: đây là ai, kênh nói về gì, theo dõi được lợi gì.</p>
<ul>
<li><b>Ảnh đại diện:</b> ảnh rõ mặt, nền đơn giản, nhìn rõ ở kích thước nhỏ.</li>
<li><b>Tên hiển thị:</b> tên + từ khóa ngách, ví dụ "Lan | Gia dụng phòng trọ". Từ khóa giúp người tìm kiếm thấy kênh.</li>
<li><b>Tiểu sử:</b> 2 dòng, theo công thức "Giúp [ai] [được gì]" + "Video mới mỗi [lịch đăng]".</li>
<li><b>Video ghim:</b> ghim 3 video thể hiện rõ nhất định vị, ưu tiên video có nhiều lượt xem hoặc ra đơn.</li>
<li><b>Phòng trưng bày:</b> khi đã gắn giỏ, sắp xếp sản phẩm theo nhóm, sản phẩm bán chạy lên đầu.</li>
</ul>
<div class="ex"><b>Tiểu sử mẫu:</b> "Test thật đồ bếp dưới 300k cho phòng trọ 🍳 Video mới 8h tối mỗi ngày." Ngắn, rõ người xem, rõ lợi ích, có lịch đăng.</div>
<h5>Lỗi thường gặp</h5>
<ul><li>Để số điện thoại, Zalo trong tiểu sử để bán ngoài sàn, dễ bị coi là dẫn người mua ra ngoài.</li><li>Đổi tên kênh liên tục.</li><li>Ảnh đại diện mờ hoặc dùng ảnh trên mạng.</li></ul>
<h5>Thực hành tại lớp</h5>
<p>Học viên sửa hồ sơ ngay tại lớp, chụp màn hình trước và sau, cả lớp chấm theo checklist 5 mục.</p>`,

m2l3: `
<h5>Giảng giải</h5>
<p>Nuôi kênh là giai đoạn giúp TikTok hiểu tài khoản thuộc nhóm người dùng nào. Cách làm đúng là dùng tài khoản như một người thật quan tâm ngách đó: xem trọn video cùng ngách, thả tim, bình luận có nội dung, theo dõi các creator lớn trong ngách.</p>
<p>Song song, học viên đăng 1–2 video mỗi ngày đúng trụ nội dung. Tuần đầu chưa cần gắn giỏ, mục tiêu là luyện tay nghề quay dựng và tìm hiểu kiểu video nào được xem lâu.</p>
<h5>Lịch nuôi kênh mỗi ngày (gợi ý)</h5>
<ol><li>Sáng (10 phút): xem và tương tác 10–15 video cùng ngách.</li><li>Trưa: quay 1 video theo kịch bản đã viết sẵn.</li><li>Tối (giờ người xem rảnh, thường 19h–22h): đăng video, ở lại 15 phút trả lời bình luận.</li><li>Trước khi ngủ: ghi lại lượt xem, tỷ lệ xem hết của video hôm qua.</li></ol>
<div class="ex"><b>Ví dụ:</b> Video thứ 3 của Lan có tỷ lệ xem hết cao gấp đôi các video khác vì mở đầu bằng cảnh kết quả. Lan rút kinh nghiệm, 4 video sau đều mở bằng kết quả.</div>
<h5>Lỗi thường gặp</h5>
<ul><li>Mua follower, mua tương tác: tài khoản bị đánh giá kém chất lượng.</li><li>Đăng lại video của người khác.</li><li>Đăng 5–10 video một ngày chất lượng thấp.</li><li>Xóa video ít view liên tục.</li></ul>
<h5>Thực hành tại lớp</h5>
<p>Học viên lập lịch đăng 14 ngày: ngày, trụ nội dung, ý tưởng video, giờ đăng.</p>`,

/* ================= MODULE 3 ================= */
m3l0: `
<h5>Giảng giải</h5>
<p>Sáu tiêu chí trong bảng tóm tắt là bộ lọc. Một sản phẩm tốt không cần điểm tối đa ở mọi tiêu chí, nhưng không được "trượt" ở hai tiêu chí: <b>đánh giá shop</b> và <b>rủi ro chính sách</b>. Hai tiêu chí này quyết định hoa hồng có về tay hay không.</p>
<p><b>Giá bán:</b> người mới nên ưu tiên sản phẩm giá thấp đến trung bình vì người xem dễ mua theo cảm xúc. Sản phẩm giá cao cần kênh có uy tín và nội dung thuyết phục hơn.</p>
<p><b>Tính thể hiện:</b> hỏi "Tôi có cho người xem thấy hiệu quả trong 3–5 giây được không?". Cây lau nhà xoay hút sạch vết bẩn: dễ. Vitamin: khó, và rủi ro nói quá công dụng.</p>
<p><b>Xu hướng:</b> không cần sản phẩm "hot" nhất. Sản phẩm đang có người bán đều đặn là dấu hiệu có nhu cầu thật.</p>
<div class="ex"><b>Ví dụ chấm điểm (mỗi tiêu chí 1–5):</b> Bàn chải điện 249.000đ, hoa hồng 12%, shop 4,8 sao 5.000 lượt bán, dễ quay cận cảnh, đang có nhiều video bán, hàng thông thường → 4+4+5+4+4+5 = 26/30 → nên thử.</div>
<h5>Lỗi thường gặp</h5>
<ul><li>Chọn theo hoa hồng cao nhất.</li><li>Không đọc bình luận đánh giá 1–2 sao của shop.</li><li>Chọn sản phẩm mình chưa từng dùng và không xin được mẫu.</li></ul>
<h5>Thực hành tại lớp</h5>
<p>Mỗi học viên chấm điểm 3 sản phẩm theo 6 tiêu chí, có thể dùng công cụ "Đánh giá sản phẩm" trong tab Ứng dụng AI để so sánh với cách mình chấm.</p>`,

m3l1: `
<h5>Giảng giải</h5>
<p><b>Trung tâm affiliate</b> trong TikTok Shop là nơi tìm sản phẩm chính. Dạy học viên dùng bộ lọc: danh mục đúng ngách, sắp xếp theo lượt bán, lọc mức hoa hồng, rồi mở từng sản phẩm xem đánh giá và video đang bán.</p>
<p><b>Học từ creator cùng ngách:</b> lướt 20–30 video bán hàng gần đây của các kênh cùng ngách. Ghi lại sản phẩm nào xuất hiện nhiều lần ở nhiều kênh khác nhau: đó là sản phẩm có nhu cầu đã được chứng minh. Học cách họ quay, không sao chép video.</p>
<p><b>Lời mời từ nhà bán:</b> khi kênh có video tốt, lời mời sẽ đến hộp thư. Đọc kỹ điều khoản: mức hoa hồng, thời hạn, số video cam kết.</p>
<h5>Cách ghi chép</h5>
<p>Tạo bảng gồm: tên sản phẩm, link, giá, hoa hồng, điểm shop, số video đang bán thấy được, ý tưởng video. Danh sách này là "kho hàng" để học viên chọn mỗi tuần.</p>
<div class="ex"><b>Ví dụ:</b> Lướt 25 video ngách gia dụng, Minh thấy "móc dán tường chịu lực" xuất hiện ở 6 kênh khác nhau trong 2 tuần. Minh thêm vào danh sách thử nghiệm và nghĩ cách quay khác: treo thử vật nặng tăng dần.</div>
<h5>Lỗi thường gặp</h5>
<ul><li>Tải video của kênh khác về đăng lại.</li><li>Chỉ tìm trong một nguồn duy nhất.</li></ul>
<h5>Thực hành tại lớp</h5>
<p>Trong 20 phút, mỗi học viên tìm đủ 10 sản phẩm theo 3 nguồn và điền vào bảng ghi chép.</p>`,

m3l2: `
<h5>Giảng giải</h5>
<p>Mẫu thử giúp học viên quay video thật và nói trải nghiệm thật, đây là nền tảng của nội dung đáng tin. Nhà bán gửi mẫu khi thấy kênh có khả năng bán, nên lời đề nghị phải chuyên nghiệp và rõ ràng.</p>
<h5>Mẫu tin nhắn xin mẫu</h5>
<div class="ex">"Chào shop, mình là Lan, kênh @lan.giadung chuyên đồ gia dụng cho phòng trọ (2.300 follower, video gần nhất 15.000 lượt xem). Mình muốn review [tên sản phẩm]: cam kết 2 video trong 7 ngày sau khi nhận hàng, gắn giỏ sản phẩm của shop. Link video tốt nhất của mình: [link]. Cảm ơn shop!"</div>
<p>Sau khi nhận mẫu: dùng thật ít nhất 2–3 ngày, ghi lại cả ưu và nhược. Đăng đúng hạn, gửi link cho nhà bán, báo kết quả nếu có đơn. Nhà bán nhớ những creator giữ lời, và lần sau sẽ chủ động gửi lời mời mục tiêu.</p>
<h5>Lỗi thường gặp</h5>
<ul><li>Nhận mẫu rồi không đăng, làm mất uy tín với nhà bán.</li><li>Quay ngay khi mở hộp, chưa dùng thật đã khen.</li><li>Xin quá nhiều mẫu cùng lúc, không kịp làm video.</li></ul>
<h5>Thực hành tại lớp</h5>
<p>Học viên viết tin nhắn xin mẫu cho 3 sản phẩm trong danh sách, giảng viên sửa trực tiếp.</p>`,

m3l3: `
<h5>Giảng giải</h5>
<p>Một video không ra đơn chưa nói lên điều gì, vì có thể hook chưa tốt hoặc đăng sai giờ. Quy tắc 3–5 video giúp học viên không bỏ sản phẩm quá sớm, cũng không "cố" quá lâu với sản phẩm không có cầu.</p>
<ol><li><b>Video 1–2:</b> hai định dạng khác nhau (review dùng thử và trước/sau).</li><li><b>Video 3–4:</b> giữ định dạng tốt hơn, đổi hook.</li><li><b>Video 5:</b> đổi góc nhìn hoặc đối tượng người xem.</li></ol>
<p>Sau 5 video: có đơn thì nhân bản (Module 6); không có đơn nhưng CTR tốt thì xem lại giá và trang sản phẩm; CTR thấp ở mọi video thì thay sản phẩm.</p>
<div class="ex"><b>Ví dụ:</b> Video 1 và 2 của sản phẩm "đèn cảm ứng tủ quần áo" chỉ 800 lượt xem. Video 3 đổi hook thành cảnh mở tủ tối om rồi đèn tự sáng, đạt 12.000 lượt xem và 9 đơn. Sản phẩm không tệ, hook mới là vấn đề.</div>
<h5>Lỗi thường gặp</h5>
<ul><li>Bỏ sản phẩm sau 1 video.</li><li>Đổi nhiều thứ cùng lúc nên không biết điều gì tạo khác biệt.</li></ul>
<h5>Thực hành tại lớp</h5>
<p>Chọn 1 sản phẩm, lập kế hoạch 5 video: định dạng và hook của từng video.</p>`,

/* ================= MODULE 4 ================= */
m4l0: `
<h5>Giảng giải</h5>
<p>Người xem lướt TikTok rất nhanh. Cấu trúc 4 phần giúp video giữ được họ từ giây đầu đến khi bấm giỏ hàng.</p>
<p><b>Hook (0–3 giây)</b> quyết định người xem có ở lại không. Hook mạnh dùng ít nhất một trong ba thứ: hình ảnh bất ngờ, câu nói chạm đúng vấn đề, hoặc lời hứa về kết quả. Hook gồm cả hình, lời và chữ trên màn hình.</p>
<p><b>Vấn đề (3–8 giây)</b> khiến người xem thấy "đúng là mình". Mô tả nỗi khó chịu cụ thể: "Tóc rụng đầy thảm, quét mãi không sạch."</p>
<p><b>Giải pháp và chứng minh (8–30 giây)</b> là phần bán hàng thật. Cho thấy sản phẩm hoạt động: cận cảnh, so sánh trước sau, thao tác thật. Nói 2–3 điểm nổi bật, không liệt kê hết thông số.</p>
<p><b>Kêu gọi hành động</b>: nói rõ người xem cần làm gì ("bấm giỏ hàng góc trái"), kèm lý do làm ngay nếu có thật (đang có mã giảm giá).</p>
<div class="ex"><b>Ví dụ video 25 giây "máy hút bụi mini":</b><br>0–3s: Cận cảnh máy hút sạch một đống tóc trên thảm. Chữ: "Thứ cứu mình khỏi tóc rụng."<br>3–7s: "Ở trọ nuôi mèo, ngày nào thảm cũng đầy lông."<br>7–21s: Hút thảm, gầm giường, bàn phím; cận cảnh hộp chứa bụi đầy.<br>21–25s: "Mình để link ở giỏ hàng, đang có mã giảm nữa nhé."</div>
<h5>Lỗi thường gặp</h5>
<ul><li>Mở đầu bằng "Xin chào mọi người, hôm nay mình sẽ review…": người xem lướt đi.</li><li>Chứng minh bằng lời thay vì bằng hình.</li><li>Quên kêu gọi bấm giỏ.</li></ul>
<h5>Thực hành tại lớp</h5>
<p>Xem 5 video bán hàng do giảng viên chọn, học viên đánh dấu thời điểm từng phần bắt đầu và chấm phần nào mạnh nhất.</p>`,

m4l1: `
<h5>Giảng giải</h5>
<p>Hook không cần sáng tạo từ con số 0. Mười mẫu hook trong phần tóm tắt là công thức đã được nhiều creator dùng. Học viên thay phần trong ngoặc vuông bằng sản phẩm và vấn đề của mình.</p>
<p>Ba nguyên tắc khi dùng mẫu hook:</p>
<ol><li><b>Hình và lời cùng nói một ý.</b> Câu "Trước và sau 7 ngày" phải đi kèm hình trước/sau ngay trong 3 giây đầu.</li><li><b>Cụ thể thắng chung chung.</b> "Món đồ 59k giúp mình bớt 20 phút dọn nhà mỗi sáng" tốt hơn "Món đồ siêu tiện".</li><li><b>Trung thực.</b> Hook gây tò mò nhưng không hứa điều sản phẩm không làm được. Con số trong hook phải có căn cứ.</li></ol>
<div class="ex"><b>Ví dụ biến tấu một mẫu hook cho 3 sản phẩm:</b><br>Mẫu: "Ai hay bị [vấn đề] thì xem cái này."<br>• "Ai hay quên tắt đèn phòng tắm thì xem cái này." (đèn cảm ứng)<br>• "Ai hay bị tê tay khi gõ phím lâu thì xem cái này." (kê tay bàn phím)<br>• "Ai hay bị nồi cơm cháy đáy thì xem cái này." (nồi chống dính)</div>
<h5>Lỗi thường gặp</h5>
<ul><li>Dùng hook giật gân không liên quan sản phẩm.</li><li>Hook nói một đằng, hình một nẻo.</li></ul>
<h5>Thực hành tại lớp</h5>
<p>Mỗi học viên viết 10 hook cho một sản phẩm của mình (mỗi mẫu một hook), cả lớp bình chọn 3 hook tốt nhất. Có thể dùng công cụ "Chấm điểm kịch bản" để góp ý thêm.</p>`,

m4l2: `
<h5>Giảng giải</h5>
<p>Định dạng là "khung" của video. Mỗi sản phẩm hợp với 1–2 định dạng. Thử nhiều định dạng cho cùng sản phẩm là cách nhanh nhất tìm ra video thắng.</p>
<ul>
<li><b>Review dùng thử:</b> phổ biến nhất. Nói cả một nhược điểm nhỏ ("hơi ồn một chút") làm video đáng tin hơn hẳn.</li>
<li><b>Trước / sau:</b> mạnh nhất với sản phẩm làm sạch, làm đẹp, sắp xếp. Bắt buộc cùng góc máy, cùng ánh sáng, không dùng filter khác nhau.</li>
<li><b>Đập hộp:</b> hợp đồ công nghệ, quà tặng. Cận cảnh, nhịp nhanh, tập trung khoảnh khắc "wow".</li>
<li><b>So sánh:</b> đặt hai lựa chọn cạnh nhau, chỉ ra khác biệt bằng thử nghiệm thật. Không chê sản phẩm của thương hiệu khác bằng thông tin sai.</li>
<li><b>Tình huống đời thường:</b> kể chuyện ngắn 15–20 giây có vấn đề và cách giải. Hợp gia dụng, mẹ và bé.</li>
</ul>
<div class="ex"><b>Ví dụ một sản phẩm, ba định dạng (kệ gia vị xoay):</b> Review: dùng 2 tuần thấy gì. Trước/sau: góc bếp bừa bộn → gọn gàng. Tình huống: nấu ăn vội, tìm lọ tiêu mãi không thấy.</div>
<h5>Thực hành tại lớp</h5>
<p>Mỗi học viên chọn 1 sản phẩm, viết ý tưởng ngắn cho 3 định dạng khác nhau, chọn 1 để quay trong tuần.</p>`,

m4l3: `
<h5>Giảng giải</h5>
<p>Điện thoại là đủ để làm video bán hàng tốt. Ba thứ quan trọng theo thứ tự: <b>âm thanh rõ, ánh sáng đủ, khung hình ổn định</b>.</p>
<ul>
<li><b>Âm thanh:</b> nói gần điện thoại hoặc dùng mic cài áo giá rẻ. Quay ở phòng ít vang (có rèm, chăn, gối). Người xem bỏ qua video nghe không rõ nhanh hơn video hình chưa đẹp.</li>
<li><b>Ánh sáng:</b> đứng quay mặt về phía cửa sổ vào ban ngày. Buổi tối dùng đèn bàn hoặc đèn vòng. Tránh đèn ngay trên đầu vì tạo bóng tối dưới mắt.</li>
<li><b>Khung hình:</b> quay dọc 9:16, dùng giá đỡ hoặc tựa vào chồng sách. Cảnh cận sản phẩm quay sát, lấy nét bằng cách chạm vào màn hình.</li>
</ul>
<h5>Quy trình dựng nhanh (CapCut hoặc trình sửa của TikTok)</h5>
<ol><li>Cắt bỏ khoảng lặng, mỗi cảnh 1–3 giây.</li><li>Đặt cảnh mạnh nhất lên đầu làm hook.</li><li>Thêm phụ đề tự động, sửa lỗi chính tả.</li><li>Thêm chữ hook trên màn hình 3 giây đầu.</li><li>Nhạc nền nhỏ, chọn trong thư viện được phép dùng cho nội dung thương mại.</li></ol>
<div class="ex"><b>Mẹo:</b> Quay thừa cảnh cận (b-roll) mỗi lần có sản phẩm: cầm lên, mở nắp, dùng thử. Kho cảnh này dùng lại cho nhiều video sau.</div>
<h5>Lỗi thường gặp</h5>
<ul><li>Quay ngang.</li><li>Nhạc to át lời nói.</li><li>Dùng nhạc có bản quyền không được phép.</li></ul>
<h5>Thực hành tại lớp</h5>
<p>Quay một video 20 giây ngay tại lớp với sản phẩm bất kỳ, dựng trong 15 phút, chiếu cho cả lớp góp ý.</p>`,

m4l4: `
<h5>Giảng giải</h5>
<p>Viết kịch bản trước khi quay giúp video ngắn gọn và đủ ý. Kịch bản dạng bảng 3 cột (thời gian, hình ảnh, lời thoại) là đủ. Viết lời thoại như đang nói chuyện với một người bạn, câu ngắn, không đọc thông số.</p>
<div class="ex"><b>Kịch bản mẫu hoàn chỉnh: "Bình giữ nhiệt 500ml – 159.000đ"</b><br>
0–3s | Đổ đá vào bình, lắc mạnh, chữ "Để trong xe 8 tiếng" | "Đá vẫn còn sau cả ngày trong ô tô nóng."<br>
3–8s | Cầm chai nước thường âm ấm | "Mình chán cảnh nước đá mua sáng, trưa đã nóng."<br>
8–22s | Mở nắp sau 8 tiếng, cận cảnh đá; thao tác nắp một tay; bỏ vào túi xách | "Mở ra vẫn còn đá. Nắp bật một tay, không rỉ nước, vừa túi xách nữa."<br>
22–27s | Chỉ tay xuống góc trái | "Mình gắn ở giỏ hàng nhé, có 4 màu."</div>
<p>Kịch bản trên đúng cấu trúc 4 phần, mỗi lời hứa đều có hình chứng minh, và không nói quá công dụng (chỉ nói điều đã thử).</p>
<h5>Lỗi thường gặp</h5>
<ul><li>Kịch bản quá dài, quay ra video 1 phút rưỡi.</li><li>Viết văn viết thay vì văn nói.</li></ul>
<h5>Thực hành tại lớp</h5>
<p>Học viên viết 2 kịch bản theo mẫu, so sánh với kết quả của công cụ "Viết kịch bản video" trong tab Ứng dụng AI, giữ lại phần tốt nhất của mỗi bản.</p>`,

/* ================= MODULE 5 ================= */
m5l0: `
<h5>Giảng giải</h5>
<p>Buổi live thành công được quyết định trước khi bấm nút phát. Chuẩn bị kỹ giúp người mới bớt run và không bị "khựng" trên sóng.</p>
<ul>
<li><b>Sản phẩm:</b> 3–5 sản phẩm cùng ngách. Một sản phẩm giá thấp mở màn để có đơn đầu tiên, tạo không khí. Kiểm tra giá và mã giảm giá trong giỏ ngay trước giờ live.</li>
<li><b>Mẫu thật:</b> để sẵn trên bàn theo thứ tự giới thiệu.</li>
<li><b>Thiết bị:</b> điện thoại sạc đầy hoặc cắm sạc, giá đỡ, đèn, mạng ổn định (thử tốc độ trước). Bật chế độ không làm phiền.</li>
<li><b>Bối cảnh:</b> nền gọn, có liên quan đến ngách (góc bếp cho đồ gia dụng, bàn trang điểm cho mỹ phẩm).</li>
<li><b>Báo trước:</b> đăng một video ngắn báo giờ live trước 1–2 tiếng.</li>
</ul>
<div class="ex"><b>Ví dụ giờ live:</b> Kênh đồ gia dụng của Lan chọn 20h30–21h15 vì số liệu cho thấy người theo dõi online nhiều nhất lúc 20h–22h. Lan live cố định thứ 3, 5, 7 để người xem nhớ lịch.</div>
<h5>Lỗi thường gặp</h5>
<ul><li>Live không có sản phẩm thật để dùng thử.</li><li>Giá nói trên live khác giá trong giỏ.</li><li>Live lúc người theo dõi đang ngủ hoặc đi làm.</li></ul>
<h5>Thực hành tại lớp</h5>
<p>Học viên chuẩn bị bàn live với 3 sản phẩm, giảng viên kiểm tra theo checklist.</p>`,

m5l1: `
<h5>Giảng giải</h5>
<p>Một buổi live 30–60 phút là nhiều "vòng" 10–15 phút lặp lại. Người xem vào ra liên tục, nên mỗi vòng phải đủ để một người mới vào hiểu và mua được.</p>
<div class="ex"><b>Lời thoại mẫu một vòng (kẹp tóc càng cua, 29.000đ, mua 2 tặng 1):</b><br>
<b>Chào:</b> "Chào cả nhà mới vào nha, hôm nay Lan có mấy món làm tóc gọn trong 10 giây, cuối buổi có quà cho bạn hỏi hay nhất."<br>
<b>Giới thiệu:</b> "Tóc mình dày, kẹp thường là tuột. Xem này (kẹp thật trên sóng, lắc đầu) không tuột. Răng kẹp bo tròn nên không đau da đầu."<br>
<b>Trả lời:</b> "Bạn Hoa hỏi tóc mỏng dùng được không? Được nè, mình kẹp thử cho bạn xem kiểu tóc mỏng."<br>
<b>Chốt:</b> "29 nghìn một cái, mua 2 tặng 1. Cả nhà bấm vào giỏ hàng, sản phẩm số 1 nha."<br>
<b>Chuyển:</b> "Ai lấy rồi comment 'xong' cho Lan biết nha. Giờ mình sang món số 2…"</div>
<p>Viết sẵn lời thoại cho mỗi sản phẩm, in ra đặt cạnh điện thoại. Sau vài buổi, học viên sẽ nói tự nhiên mà không cần nhìn.</p>
<h5>Lỗi thường gặp</h5>
<ul><li>Nói liên tục không nhìn bình luận.</li><li>Giới thiệu quá lâu một sản phẩm.</li><li>Ép mua bằng khan hiếm giả.</li></ul>
<h5>Thực hành tại lớp</h5>
<p>Học viên đóng vai: một người live, ba người làm khán giả bình luận câu hỏi. Đổi vai sau mỗi vòng 10 phút. Có thể dùng công cụ "Kịch bản livestream" để chuẩn bị.</p>`,

m5l2: `
<h5>Giảng giải</h5>
<p>TikTok ưu tiên đẩy những phiên live có nhiều tương tác: bình luận, thả tim, chia sẻ, thời gian xem. Tương tác cũng giúp người xem cảm thấy được quan tâm, nên dễ mua hơn.</p>
<ul>
<li><b>Gọi tên:</b> "Chào Minh mới vào", "Cảm ơn chị Hoa đã đặt đơn đầu tiên".</li>
<li><b>Câu hỏi một chạm:</b> "Ai da dầu gõ 1, da khô gõ 2" giúp người xem dễ tham gia.</li>
<li><b>Nhắc lại:</b> mỗi 3–5 phút nói lại "Mình đang giới thiệu sản phẩm số 2 trong giỏ hàng".</li>
<li><b>Hỏi đáp thật:</b> câu hỏi khó thì thử ngay trên sóng thay vì nói chung chung.</li>
</ul>
<div class="ex"><b>Xử lý bình luận tiêu cực:</b> Có người viết "Hàng này dỏm". Trả lời bình tĩnh: "Cảm ơn bạn góp ý, mình dùng 2 tuần rồi, để mình thử lại cho bạn xem trực tiếp nha." Không tranh cãi, không xóa bình luận góp ý lịch sự.</div>
<h5>Lỗi thường gặp</h5>
<ul><li>Cố tạo khan hiếm giả ("còn 3 cái cuối" khi kho còn nhiều).</li><li>Im lặng khi chưa có người xem. Hãy nói như đang có người xem.</li></ul>
<h5>Thực hành tại lớp</h5>
<p>Mỗi học viên viết 5 câu hỏi tương tác cho ngách của mình và 3 câu trả lời cho 3 bình luận tiêu cực thường gặp.</p>`,

m5l3: `
<h5>Giảng giải</h5>
<p>Sau mỗi buổi live, dành 15 phút xem số liệu và bản ghi. Đây là cách duy nhất để buổi sau tốt hơn buổi trước.</p>
<ul>
<li><b>Lượt xem và người xem cùng lúc cao nhất:</b> live có kéo được người không?</li>
<li><b>Thời gian xem trung bình:</b> người xem ở lại bao lâu? Dưới 1 phút nghĩa là phần mở đầu hoặc nhịp live chưa giữ được.</li>
<li><b>Số đơn theo sản phẩm:</b> sản phẩm nào nên giữ, sản phẩm nào nên đổi.</li>
<li><b>Thời điểm người xem rời đi nhiều:</b> xem lại đoạn đó trong bản ghi để biết lý do.</li>
</ul>
<div class="ex"><b>Ví dụ nhật ký sau live:</b> Buổi 3: 420 lượt xem, cùng lúc cao nhất 18, xem trung bình 1 phút 40 giây, 7 đơn (5 đơn sản phẩm số 1). Người xem rời nhiều ở phút 22 khi Lan đọc thông số quá lâu. Buổi sau: cắt phần thông số, thay bằng thử trực tiếp.</div>
<h5>Thực hành tại lớp</h5>
<p>Học viên viết nhật ký cho buổi live thử: 4 chỉ số, 1 điều làm tốt, 3 điều cần sửa.</p>`,

/* ================= MODULE 6 ================= */
m6l0: `
<h5>Giảng giải</h5>
<p>Mỗi video bán hàng đi qua một phễu: người xem thấy video → xem đủ lâu → bấm vào sản phẩm → mua → không hoàn đơn. Video "chết" ở khâu nào thì sửa khâu đó, không sửa lung tung.</p>
<p>So sánh với chính kênh mình thay vì với con số "chuẩn" trên mạng. Mỗi ngách, mỗi loại sản phẩm có mức CTR và CR khác nhau. Lấy trung bình 10 video gần nhất làm mốc, video nào thấp hơn hẳn mốc ở khâu nào thì khâu đó có vấn đề.</p>
<div class="ex"><b>Ví dụ chẩn đoán:</b><br>Video A: 20.000 lượt xem, tỷ lệ xem hết 8% (trung bình kênh 18%) → yếu ở hook.<br>Video B: 15.000 lượt xem, xem hết 20%, CTR 0,4% (trung bình 1,5%) → người xem thích video nhưng không tò mò sản phẩm: CTA và cách giới thiệu sản phẩm cần sửa.<br>Video C: CTR 2%, nhưng 200 lượt bấm chỉ ra 1 đơn → xem lại giá, đánh giá shop, ảnh trang sản phẩm.</div>
<h5>Lỗi thường gặp</h5>
<ul><li>Video ít đơn là kết luận "sản phẩm không bán được".</li><li>So sánh kênh mình với kênh triệu follower.</li></ul>
<h5>Thực hành tại lớp</h5>
<p>Học viên nhập 5–10 video vào Bảng theo dõi trong phần mềm, tìm khâu yếu của từng video, rồi chạy công cụ "Phân tích số liệu" để đối chiếu.</p>`,

m6l1: `
<h5>Giảng giải</h5>
<p>Thử nghiệm A/B là làm 2 phiên bản video giống hệt nhau, chỉ khác <b>một</b> yếu tố, để biết yếu tố đó có tạo khác biệt không. Đổi nhiều thứ cùng lúc thì không biết thứ nào hiệu quả.</p>
<ol><li>Chọn yếu tố muốn thử: hook, chữ trên màn hình, độ dài, CTA, giờ đăng.</li><li>Làm 2 bản, giữ nguyên mọi thứ khác.</li><li>Đăng cách nhau 1 ngày, cùng khung giờ.</li><li>So sánh sau 48–72 giờ bằng chỉ số liên quan (thử hook thì xem tỷ lệ xem hết; thử CTA thì xem CTR).</li><li>Ghi lại kết quả vào sổ "những gì hiệu quả với kênh mình".</li></ol>
<div class="ex"><b>Ví dụ:</b> Bản A mở đầu bằng mặt người nói "Món này hay lắm". Bản B mở đầu bằng cận cảnh kết quả. Sau 3 ngày: A xem hết 9%, B xem hết 21%. Kết luận: với kênh này, mở bằng kết quả hiệu quả hơn.</div>
<p>Lưu ý: kết quả của một lần thử có thể do may rủi. Thử lại 2–3 lần với sản phẩm khác trước khi coi đó là quy tắc.</p>
<h5>Thực hành tại lớp</h5>
<p>Mỗi học viên lên kế hoạch 1 thử nghiệm A/B: yếu tố thử, hai phiên bản, chỉ số đánh giá.</p>`,

m6l2: `
<h5>Giảng giải</h5>
<p>Khi một video ra đơn đều, đó là tín hiệu thị trường: sản phẩm có cầu và góc nội dung đúng. Thay vì tìm sản phẩm mới, hãy khai thác tiếp video thắng bằng các biến thể.</p>
<ul><li><b>Đổi hook</b>, giữ thân video.</li><li><b>Đổi bối cảnh:</b> quay ở nơi khác (bếp → văn phòng).</li><li><b>Đổi người xem mục tiêu:</b> cùng sản phẩm, nói với sinh viên rồi nói với mẹ bỉm.</li><li><b>Đổi định dạng:</b> review → trước/sau → tình huống.</li><li><b>Cắt clip ngắn</b> từ video hoặc buổi live dài, dùng tab Tách video trong phần mềm.</li></ul>
<div class="ex"><b>Ví dụ:</b> Video "bình giữ nhiệt để trong ô tô 8 tiếng" ra 40 đơn. Lan làm thêm: bình đi làm văn phòng, bình cho học sinh đi học, bình đi tập gym. 3 biến thể ra thêm 55 đơn.</div>
<h5>Lỗi thường gặp</h5>
<ul><li>Đăng lại y nguyên video cũ: dễ bị coi là nội dung trùng lặp.</li><li>Ngừng làm sản phẩm đang bán tốt để chạy theo sản phẩm mới.</li></ul>
<h5>Thực hành tại lớp</h5>
<p>Chọn video tốt nhất của mình (hoặc video mẫu), viết 5 ý tưởng biến thể theo 5 cách trên.</p>`,

m6l3: `
<h5>Giảng giải</h5>
<p>Quảng cáo khuếch đại cái đang hiệu quả, không cứu được video kém. Chỉ chi tiền cho video đã ra đơn tự nhiên.</p>
<p>Hai hướng thường gặp: (1) creator tự trả tiền đẩy video bằng công cụ quảng bá trong TikTok; (2) creator cấp mã ủy quyền video để nhà bán dùng video đó chạy quảng cáo bằng tiền của nhà bán. Hướng 2 không tốn tiền của creator và thường vẫn được hưởng hoa hồng từ đơn phát sinh. Điều khoản cụ thể thay đổi theo chương trình, cần đọc kỹ và thỏa thuận rõ với nhà bán.</p>
<h5>Cách tính hòa vốn khi tự chạy</h5>
<div class="ex"><b>Ví dụ:</b> Hoa hồng mỗi đơn khoảng 20.000đ. Chạy 200.000đ được 8 đơn → chi phí mỗi đơn 25.000đ, cao hơn hoa hồng → lỗ, nên dừng. Nếu được 14 đơn → chi phí mỗi đơn ≈ 14.300đ → có lãi, có thể tăng dần ngân sách.</div>
<p>Nguyên tắc: bắt đầu ngân sách nhỏ, đặt trước mức chi tối đa, xem số liệu sau 1–2 ngày, dừng ngay khi chi phí mỗi đơn vượt hoa hồng.</p>
<h5>Lỗi thường gặp</h5>
<ul><li>Chạy quảng cáo cho video mới đăng chưa có số liệu.</li><li>Không tính chi phí mỗi đơn, chỉ nhìn lượt xem tăng.</li></ul>
<h5>Thực hành tại lớp</h5>
<p>Học viên tính điểm hòa vốn cho 3 tình huống giảng viên đưa ra.</p>`,

/* ================= MODULE 7 ================= */
m7l0: `
<h5>Giảng giải</h5>
<p>Vi phạm làm mất nhiều thứ hơn một video: kênh có thể bị hạn chế phân phối, mất quyền gắn giỏ hàng, hoặc bị khóa. Phần lớn vi phạm của người mới đến từ thói quen nói quá để chốt đơn, không phải cố ý.</p>
<p>Nguyên tắc gốc: <b>chỉ nói điều mình đã thử và chứng minh được, và điều nhà sản xuất công bố</b>. Thay khẳng định tuyệt đối bằng trải nghiệm cá nhân.</p>
<div class="ex"><b>Câu nên sửa → câu an toàn hơn:</b><br>"Trị dứt điểm mụn" → "Mình dùng 3 tuần, da mình đỡ mụn hơn, mỗi người sẽ khác."<br>"Giảm 5kg trong 1 tuần" → (không nên bán sản phẩm hứa giảm cân nếu chưa hiểu quy định)<br>"Rẻ nhất thị trường" → "Giá đang có mã giảm còn 159k."<br>"Inbox Zalo để có giá sỉ" → bỏ hoàn toàn, mọi giao dịch qua giỏ hàng.<br>"Chỉ còn 2 cái cuối" (không đúng) → "Mã giảm giá dùng được đến hết hôm nay" (nếu đúng).</div>
<h5>Nhóm hàng cần tránh khi mới bắt đầu</h5>
<ul><li>Thực phẩm chức năng, sản phẩm nói về sức khỏe, giảm cân.</li><li>Thuốc, thiết bị y tế.</li><li>Hàng không rõ nguồn gốc, hàng nhái thương hiệu.</li></ul>
<h5>Thực hành tại lớp</h5>
<p>Giảng viên đưa 10 câu thoại, học viên phân loại an toàn/vi phạm và viết lại. Kiểm tra lại bằng công cụ "Kiểm tra vi phạm".</p>`,

m7l1: `
<h5>Giảng giải</h5>
<p>Khi giới thiệu sản phẩm, creator đang đứng ra bảo chứng cho sản phẩm trước người xem. Người xem mua vì tin creator. Nếu thông tin sai, creator mất uy tín và có thể phải chịu trách nhiệm theo quy định về quảng cáo.</p>
<p>Quy định pháp luật Việt Nam về quảng cáo và người có ảnh hưởng trên mạng đã được siết chặt trong những năm gần đây, trong đó có yêu cầu người quảng cáo phải tìm hiểu, kiểm tra thông tin sản phẩm. Quy định có thể thay đổi, <b>giảng viên cập nhật văn bản mới nhất trước mỗi khóa</b>.</p>
<h5>Ba việc phải làm với mọi sản phẩm</h5>
<ol><li><b>Dùng thử thật</b> trước khi nói về công dụng.</li><li><b>Kiểm tra giấy tờ cơ bản:</b> nhãn mác, nguồn gốc, với mỹ phẩm và thực phẩm thì hỏi nhà bán giấy công bố sản phẩm.</li><li><b>Lưu bằng chứng:</b> ảnh chụp trao đổi với nhà bán, thông tin sản phẩm tại thời điểm đăng.</li></ol>
<div class="ex"><b>Tình huống:</b> Nhà bán gửi kịch bản có câu "trắng da sau 7 ngày". Creator nên đề nghị sửa thành trải nghiệm thật, hoặc từ chối nếu nhà bán không đồng ý. Người đọc câu đó trên video là creator, không phải nhà bán.</div>
<h5>Thực hành tại lớp</h5>
<p>Thảo luận nhóm: 3 tình huống nhà bán yêu cầu nói quá, nhóm đưa ra cách trả lời nhà bán.</p>`,

m7l2: `
<h5>Giảng giải</h5>
<p>Hoa hồng affiliate là thu nhập. Theo quy định hiện hành, cá nhân có thu nhập phải thực hiện nghĩa vụ thuế. Cách khấu trừ và kê khai cụ thể (sàn khấu trừ trước hay cá nhân tự kê khai, ngưỡng chịu thuế) có thể thay đổi theo văn bản mới, nên phần này giảng viên <b>cập nhật và mời kế toán giải đáp</b> nếu cần.</p>
<h5>Những việc học viên nên làm ngay từ đầu</h5>
<ul><li>Nhận hoa hồng bằng tài khoản ngân hàng chính chủ.</li><li>Mỗi tháng tải hoặc chụp lại sao kê hoa hồng từ TikTok Shop.</li><li>Ghi chép thu nhập và chi phí (mẫu thử tự mua, thiết bị, quảng cáo) vào một bảng riêng.</li><li>Giữ chứng từ quảng cáo đã trả.</li></ul>
<div class="ex"><b>Bảng ghi chép mẫu theo tháng:</b> Tháng | Hoa hồng đã nhận | Đã bị khấu trừ (nếu có) | Chi phí quảng cáo | Chi phí khác | Ghi chú.</div>
<h5>Lỗi thường gặp</h5>
<ul><li>Dùng tài khoản của người thân để nhận tiền.</li><li>Không lưu sao kê, đến khi cần kê khai không có số liệu.</li></ul>
<h5>Thực hành tại lớp</h5>
<p>Học viên tạo bảng ghi chép thu nhập theo mẫu trên và điền thử số liệu giả định của 3 tháng.</p>`,

m7l3: `
<h5>Giảng giải</h5>
<p>Checklist 5 mục chỉ mất 1 phút nhưng chặn được phần lớn lỗi vi phạm. Học viên nên tập thói quen: <b>không bấm đăng khi chưa đi qua checklist</b>. Dán checklist cạnh bàn quay hoặc lưu trong ghi chú điện thoại.</p>
<ol><li><b>Công dụng:</b> đọc lại lời thoại và chữ trên màn hình, gạch mọi khẳng định mình chưa tự thử.</li><li><b>Giá và ưu đãi:</b> mở giỏ hàng kiểm tra giá và mã giảm giá đúng tại lúc đăng.</li><li><b>Bản quyền:</b> hình, nhạc, âm thanh là của mình hoặc lấy từ thư viện được phép.</li><li><b>Dẫn ra ngoài:</b> không số điện thoại, Zalo, link sàn khác trong video, caption, bình luận ghim.</li><li><b>Gắn sản phẩm:</b> đúng sản phẩm, đúng phân loại (màu, dung tích) đang nói trong video.</li></ol>
<div class="ex"><b>Ví dụ soát lỗi:</b> Video "kem chống nắng" có chữ trên màn hình "chống nắng tuyệt đối 100%". Mục 1 không đạt → sửa thành "SPF 50+ theo nhà sản xuất, mình dùng đi học cả ngày không bị rát". Chỉ ghi chỉ số nếu đúng với bao bì.</div>
<h5>Thực hành tại lớp</h5>
<p>Học viên soát lại 3 video đã đăng của mình bằng checklist, sửa hoặc ẩn video có lỗi, chia sẻ lỗi hay gặp nhất với lớp.</p>`
};

window.PLAN = {
m1: `<p><b>Mục tiêu buổi:</b> học viên hiểu dòng tiền affiliate, các loại hoa hồng, tự tính được CTR, CR và kiểm tra được điều kiện tham gia.</p>
<p><b>Chuẩn bị:</b> máy chiếu; điện thoại có TikTok để mở mục affiliate thật; cập nhật điều kiện tham gia mới nhất; 3 bộ số liệu mẫu cho bài tính.</p>
<table><tr><th>Phút</th><th>Hoạt động</th><th>Giảng viên</th><th>Học viên</th></tr>
<tr><td>0–10</td><td>Làm quen, mục tiêu khóa</td><td>Giới thiệu lộ trình 30 ngày và cách dùng phần mềm</td><td>Đăng nhập phần mềm, giới thiệu bản thân và ngách dự định</td></tr>
<tr><td>10–30</td><td>Bài 1.1 Dòng tiền</td><td>Vẽ sơ đồ 3 bên, giải ví dụ tính hoa hồng</td><td>Tự vẽ sơ đồ, tính hoa hồng cho 1 sản phẩm</td></tr>
<tr><td>30–45</td><td>Bài 1.2 Điều kiện</td><td>Mở ứng dụng thật, chỉ đường vào mục affiliate</td><td>Kiểm tra điều kiện của mình, chụp màn hình</td></tr>
<tr><td>45–60</td><td>Bài 1.3 Hoa hồng</td><td>Phân biệt mở, mục tiêu, chiến dịch</td><td>Nhóm so sánh 3 sản phẩm</td></tr>
<tr><td>60–80</td><td>Bài 1.4 Thuật ngữ</td><td>Giải bài tính CTR, CR</td><td>Tính 3 bộ số liệu</td></tr>
<tr><td>80–90</td><td>Tổng kết</td><td>Giao bài tập, nhắc làm kiểm tra nhanh</td><td>Làm kiểm tra nhanh Module 1</td></tr></table>
<p><b>Câu hỏi thảo luận:</b> Vì sao creator không nên chọn sản phẩm chỉ vì hoa hồng cao?</p>`,
m2: `<p><b>Mục tiêu (2 buổi):</b> mỗi học viên chốt được ngách, câu định vị, 3 trụ nội dung, hồ sơ hoàn chỉnh và lịch đăng 14 ngày.</p>
<p><b>Chuẩn bị:</b> 3 kênh mẫu định vị rõ (cùng và khác ngách) để phân tích; mẫu bảng chấm ngách in sẵn.</p>
<table><tr><th>Buổi</th><th>Phút</th><th>Hoạt động</th><th>Học viên làm</th></tr>
<tr><td>1</td><td>0–15</td><td>Phân tích 3 kênh mẫu: vì sao nhớ được kênh</td><td>Nhận xét định vị từng kênh</td></tr>
<tr><td>1</td><td>15–50</td><td>Bài 2.1 Chọn ngách</td><td>Chấm 3–5 ngách, trình bày 1 phút</td></tr>
<tr><td>1</td><td>50–90</td><td>Bài 2.2 Định vị</td><td>Viết câu định vị, góp ý chéo, viết 3 trụ nội dung</td></tr>
<tr><td>2</td><td>0–40</td><td>Bài 2.3 Tối ưu hồ sơ</td><td>Sửa hồ sơ tại lớp, chấm chéo theo checklist</td></tr>
<tr><td>2</td><td>40–75</td><td>Bài 2.4 Nuôi kênh</td><td>Lập lịch đăng 14 ngày</td></tr>
<tr><td>2</td><td>75–90</td><td>Tổng kết</td><td>Kiểm tra nhanh Module 2, cam kết lịch đăng</td></tr></table>
<p><b>Câu hỏi thảo luận:</b> Nếu ngách mình thích không có nhiều sản phẩm trên TikTok Shop thì xử lý thế nào?</p>`,
m3: `<p><b>Mục tiêu:</b> học viên có danh sách 10 sản phẩm thử nghiệm đã chấm điểm và gửi được tin nhắn xin mẫu chuyên nghiệp.</p>
<p><b>Chuẩn bị:</b> 3 sản phẩm mẫu (một tốt, một rủi ro chính sách, một shop đánh giá kém) để chấm cùng lớp.</p>
<table><tr><th>Phút</th><th>Hoạt động</th><th>Giảng viên</th><th>Học viên</th></tr>
<tr><td>0–25</td><td>Bài 3.1 Tiêu chí</td><td>Chấm mẫu 3 sản phẩm cùng lớp</td><td>Chấm 3 sản phẩm của mình</td></tr>
<tr><td>25–45</td><td>Bài 3.2 Nguồn tìm</td><td>Mở trung tâm affiliate, hướng dẫn bộ lọc</td><td>Tìm đủ 10 sản phẩm, điền bảng</td></tr>
<tr><td>45–65</td><td>Bài 3.3 Xin mẫu</td><td>Phân tích tin nhắn tốt và chưa tốt</td><td>Viết tin nhắn cho 3 sản phẩm</td></tr>
<tr><td>65–80</td><td>Bài 3.4 Thử nghiệm</td><td>Giải thích quy tắc 3–5 video</td><td>Lập kế hoạch 5 video cho 1 sản phẩm</td></tr>
<tr><td>80–90</td><td>Tổng kết</td><td>Giao bài tập</td><td>Kiểm tra nhanh Module 3</td></tr></table>
<p><b>Câu hỏi thảo luận:</b> Nhà bán mời hoa hồng 25% nhưng shop mới mở 1 tuần: nhận hay không?</p>`,
m4: `<p><b>Mục tiêu (3 buổi):</b> học viên viết được kịch bản 4 phần, quay dựng hoàn chỉnh bằng điện thoại và đăng 10 video có gắn giỏ trong 2 tuần.</p>
<p><b>Chuẩn bị:</b> 5 video bán hàng mẫu để phân tích; vài sản phẩm thật để quay tại lớp; giá đỡ, đèn, mic cài áo để học viên thử.</p>
<table><tr><th>Buổi</th><th>Phút</th><th>Hoạt động</th><th>Học viên làm</th></tr>
<tr><td>1</td><td>0–45</td><td>Bài 4.1 Cấu trúc 4 phần</td><td>Phân tích 5 video mẫu</td></tr>
<tr><td>1</td><td>45–90</td><td>Bài 4.2 Hook</td><td>Viết 10 hook, bình chọn</td></tr>
<tr><td>2</td><td>0–30</td><td>Bài 4.3 Định dạng</td><td>Ý tưởng 3 định dạng cho 1 sản phẩm</td></tr>
<tr><td>2</td><td>30–90</td><td>Bài 4.4 Quay dựng</td><td>Quay và dựng video 20 giây tại lớp</td></tr>
<tr><td>3</td><td>0–40</td><td>Bài 4.5 Kịch bản</td><td>Viết 2 kịch bản, so với công cụ AI</td></tr>
<tr><td>3</td><td>40–80</td><td>Chiếu và góp ý</td><td>Chiếu video đã quay, sửa theo góp ý</td></tr>
<tr><td>3</td><td>80–90</td><td>Tổng kết</td><td>Kiểm tra nhanh Module 4</td></tr></table>
<p><b>Câu hỏi thảo luận:</b> Video nhiều lượt xem nhưng không ai mua: lỗi nằm ở phần nào của cấu trúc?</p>`,
m5: `<p><b>Mục tiêu (2 buổi):</b> học viên chạy được một buổi live thử 30 phút theo vòng kịch bản và biết đọc số liệu sau live.</p>
<p><b>Chuẩn bị:</b> 1 điện thoại live thử trong nhóm kín hoặc tài khoản luyện tập; sản phẩm mẫu; bản ghi 1 buổi live mẫu.</p>
<table><tr><th>Buổi</th><th>Phút</th><th>Hoạt động</th><th>Học viên làm</th></tr>
<tr><td>1</td><td>0–25</td><td>Bài 5.1 Chuẩn bị</td><td>Bày bàn live, kiểm tra theo checklist</td></tr>
<tr><td>1</td><td>25–60</td><td>Bài 5.2 Kịch bản vòng live</td><td>Viết lời thoại cho 3 sản phẩm</td></tr>
<tr><td>1</td><td>60–90</td><td>Bài 5.3 Tương tác</td><td>Viết câu hỏi tương tác, xử lý bình luận xấu</td></tr>
<tr><td>2</td><td>0–60</td><td>Live thử theo nhóm</td><td>Đóng vai người live và khán giả</td></tr>
<tr><td>2</td><td>60–85</td><td>Bài 5.4 Sau live</td><td>Viết nhật ký sau live</td></tr>
<tr><td>2</td><td>85–90</td><td>Tổng kết</td><td>Kiểm tra nhanh Module 5</td></tr></table>
<p><b>Câu hỏi thảo luận:</b> Live 30 phút không có ai xem: nên dừng hay tiếp tục, và làm gì cho buổi sau?</p>`,
m6: `<p><b>Mục tiêu:</b> học viên chẩn đoán được khâu yếu của từng video và lập kế hoạch thử nghiệm A/B, nhân bản video thắng.</p>
<p><b>Chuẩn bị:</b> yêu cầu học viên nhập trước số liệu video vào Bảng theo dõi; 3 tình huống tính hòa vốn quảng cáo.</p>
<table><tr><th>Phút</th><th>Hoạt động</th><th>Giảng viên</th><th>Học viên</th></tr>
<tr><td>0–25</td><td>Bài 6.1 Phễu</td><td>Chẩn đoán mẫu 3 video</td><td>Chẩn đoán video của mình, chạy công cụ Phân tích số liệu</td></tr>
<tr><td>25–45</td><td>Bài 6.2 A/B</td><td>Ví dụ một thử nghiệm</td><td>Lên kế hoạch 1 thử nghiệm</td></tr>
<tr><td>45–65</td><td>Bài 6.3 Nhân bản</td><td>Phân tích 5 cách biến thể</td><td>Viết 5 ý tưởng biến thể</td></tr>
<tr><td>65–85</td><td>Bài 6.4 Quảng cáo</td><td>Giải bài tính hòa vốn</td><td>Tính 3 tình huống</td></tr>
<tr><td>85–90</td><td>Tổng kết</td><td>Giao bài tập</td><td>Kiểm tra nhanh Module 6</td></tr></table>
<p><b>Câu hỏi thảo luận:</b> Khi nào nên bỏ một sản phẩm, khi nào nên kiên trì?</p>`,
m7: `<p><b>Mục tiêu:</b> học viên nhận ra và tự sửa được các lỗi vi phạm phổ biến, có thói quen soát checklist trước khi đăng.</p>
<p><b>Chuẩn bị:</b> cập nhật chính sách TikTok Shop và quy định quảng cáo mới nhất; 10 câu thoại mẫu có lỗi; 3 tình huống nhà bán yêu cầu nói quá.</p>
<table><tr><th>Phút</th><th>Hoạt động</th><th>Giảng viên</th><th>Học viên</th></tr>
<tr><td>0–30</td><td>Bài 7.1 Lỗi vi phạm</td><td>Phân tích từng nhóm lỗi</td><td>Phân loại và viết lại 10 câu thoại</td></tr>
<tr><td>30–50</td><td>Bài 7.2 Trách nhiệm</td><td>Cập nhật quy định mới</td><td>Thảo luận 3 tình huống</td></tr>
<tr><td>50–65</td><td>Bài 7.3 Thuế</td><td>Hướng dẫn lưu sao kê, ghi chép</td><td>Tạo bảng ghi chép thu nhập</td></tr>
<tr><td>65–85</td><td>Bài 7.4 Checklist</td><td>Soát mẫu 1 video</td><td>Soát 3 video của mình</td></tr>
<tr><td>85–90</td><td>Tổng kết</td><td>Nhắc thi cuối khóa</td><td>Kiểm tra nhanh Module 7</td></tr></table>
<p><b>Câu hỏi thảo luận:</b> Nhà bán gửi kịch bản có câu nói quá và dọa không gửi mẫu nữa nếu sửa: xử lý thế nào?</p>`
};
