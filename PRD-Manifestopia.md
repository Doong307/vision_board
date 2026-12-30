# PRD — Manifestopia v1.0

**Ngày:** 29/12/2026 · **Trạng thái:** Ready for development, chưa kiểm chứng thị trường  
**Mục tiêu release:** Soft launch tối nay sau khi vượt qua kiểm thử bắt buộc.  
**Định hướng:** Mobile-first, no login, template-based, image output.

## 1. Summary

Manifestopia biến 5–6 ảnh có sẵn và lời khẳng định tùy chọn thành một file wallpaper đẹp, sẵn sàng lưu về máy, không cần đăng ký hoặc biết thiết kế. Sản phẩm là công cụ ghép ảnh chuyên cho hình nền điện thoại; vision board 2027 là tình huống sử dụng đầu tiên, không phải giới hạn của sản phẩm.

**Product promise:** Chọn ảnh → chọn thiết kế (hoặc dùng mặc định) → lưu ảnh. Mục tiêu hoàn thành trong 60 giây, không tính thời gian người dùng đi tìm ảnh trước khi mở web.

## 2. Background / Problem

- Người tạo vision board thường phải tìm template, mở editor, nhập từng ảnh, căn bố cục, xác định kích thước và xuất file.
- Kết quả có thể bị crop khi đặt làm wallpaper hoặc bị đồng hồ che; người dùng phải làm lại.
- Bối cảnh cuối năm phù hợp để thử nhu cầu tạo vision board năm mới, nhưng không phải bằng chứng đã có product-market fit.
- Bằng chứng hiện có: điều người sáng lập tự quan sát trong quá trình tạo vision board. Chưa có phỏng vấn hay số liệu funnel độc lập.

## 3. Objective & success criteria

**Objective:** Một người lần đầu truy cập có thể tạo và tải một wallpaper phù hợp với nhu cầu của mình nhanh hơn quy trình chỉnh sửa thủ công.

Mục tiêu kiểm chứng đề xuất (chưa phải số liệu baseline):

| Metric | Định nghĩa | Mục tiêu thử nghiệm |
|---|---|---|
| Export initiation rate (primary) | Số phiên có thao tác xuất file thành công ở phía app / số phiên nhập đủ ảnh hợp lệ | ≥70% sau 7 ngày (chỉ diễn giải khi có đủ mẫu) |
| Time to first export | Median từ lúc bắt đầu chọn ảnh đến khi file sẵn sàng | ≤60 giây |
| Save-and-use task success | Người thử nghiệm thực sự lưu được file và đặt làm wallpaper, không cần hướng dẫn trực tiếp | ≥4/5 người trong kiểm thử ban đầu |
| Reliability | Tỷ lệ lần render/export thất bại / tổng lần thử | ≤5% sau 7 ngày; trước launch không có lỗi chặn luồng trên thiết bị test |

Không thể xác nhận bằng JS rằng người dùng đã lưu vào thư viện ảnh hoặc đặt làm hình nền. Đo export-ready/download-requested (proxy), xác nhận outcome thật bằng test trực tiếp. Nếu tích hợp analytics, chỉ gửi tên event, loại template, preset, thời gian và mã lỗi; không gửi ảnh, câu khẳng định, tên file hay email. Nếu chưa có analytics tối nay, ghi kết quả kiểm thử thủ công, bổ sung sau.

## 4. Market segment

**Nhóm chính** là các bạn nữ 16–33 tuổi đã có bộ ảnh mục tiêu hoặc cảm hứng, muốn làm vision board để nhìn mỗi ngày nhưng không muốn sử dụng editor phức tạp.

**Secondary (sau khi MVP được xác nhận):** Người muốn ghép ảnh cá nhân, kỷ niệm hoặc du lịch thành wallpaper.

Giả định thị trường đầu tiên là Việt Nam; giao diện tiếng Việt, hỗ trợ nội dung Việt/Anh. Giao diện trò chuyện như một người bạn, xưng “mình”, gọi “bạn”. Dùng câu ngắn, dễ thương và tự nhiên. Trên giao diện, gọi lời khẳng định là “Lời nhắn gửi mình”. Xem mục 11 trong [hướng dẫn phong cách](manifestopia-styleguide.md#11-brand-voice). Statcounter tháng 11/2026 cho thấy Apple 38,73%, Samsung 21,4%, Oppo 16,06%, Xiaomi 12,62% — tổng 88,81% thị phần theo chỉ số của nguồn. Đây là dữ liệu theo hãng, không chứng minh độ phổ biến từng model; dùng để ưu tiên kiểm thử chứ không suy diễn tỷ lệ tương thích.

Nguồn: https://gs.statcounter.com/vendor-market-share/mobile/viet-nam

## 5. Value proposition / JTBD

| Thành phần | Primary | Secondary |
|---|---|---|
| Who | Người có bộ ảnh vision board | Người muốn wallpaper từ ảnh kỷ niệm |
| Why | Muốn một lời nhắc mục tiêu mỗi ngày với ít thao tác | Muốn xem người/khoảnh khắc yêu thích mỗi ngày |
| What before | Dùng editor, chọn template, chỉnh kích thước và crop | Ghép ảnh bằng app rồi tự căn khi đặt nền |
| How | Tự bố trí ảnh, có lời khẳng định tùy chọn, preset theo device | Cùng engine ghép ảnh, bỏ qua text |
| What after | Có file ảnh đẹp sẵn dùng trong khoảng một phút | Có nhiều phiên bản wallpaper từ cùng một bộ ảnh |
| Alternatives | Canva, Picsart, editor ghép ảnh, tự chỉnh bằng tay | App collage, hình nền ảnh đơn của hệ điều hành |

**Value proposition:** Manifestopia giúp bạn biến những bức ảnh yêu thích thành wallpaper cá nhân chỉ trong vài thao tác — không cần thiết kế, đăng nhập, hay tự tính kích thước.

## 6. Solution & UX

**Một màn hình chính, không onboarding, không wizard, không page trung gian.**

1. Mở web → nút chính “Chọn ảnh” (ảnh mẫu minh họa không được tự xuất thay ảnh thật).
2. Chọn một lần 5–6 ảnh từ thư viện. Hệ thống tự tạo preview với template và kích thước đề xuất.
3. Người dùng tải ngay bằng nút “Lưu ảnh”, hoặc chạm template khác, preset thiết bị, nhập tối đa 3 câu ngắn (tùy chọn).
4. Nhận file PNG riêng. Trên mobile có phương án lưu/chia sẻ tương thích trình duyệt. Hướng dẫn đặt wallpaper ngắn chỉ hiện sau export hoặc khi cần.

**Happy path:** 2 thao tác chính tại web (mở picker và lưu) sau khi có sẵn ảnh. Nếu chọn template khác: 3 thao tác chính. Không tính chọn từng ảnh trong system picker và xác nhận lưu của hệ điều hành. Chọn device không bắt buộc: mặc định generic portrait phù hợp đa số máy; có nút sửa size ở ngay preview. Không hứa nhận diện chính xác model bằng web.

### Functional requirements — P0 (launch gate)

| ID | Yêu cầu / user story | Tiêu chí nghiệm thu |
|---|---|---|
| F01 | Tôi chọn nhiều ảnh một lần | Chọn được 2–6 ảnh (khuyến khích 5–6), JPG/PNG/WebP; mỗi ảnh hợp lệ xuất hiện đúng chiều và đúng một lần. Nếu quá 6, giữ lựa chọn tới giới hạn và báo rõ. Ảnh lỗi không làm mất ảnh hợp lệ. Test HEIC/HEIF thực tế từ iPhone; nếu không decode được, báo rõ và hướng dẫn chọn/chuyển JPG, không crash. |
| F02 | Tôi nhận kết quả mà không cần bố trí | Preview tự xuất hiện khi có ≥2 ảnh; mặc định Editorial; 3 template P0: Editorial, Mosaic, Scrapbook. Đổi template ≤1 tap, dùng lại ảnh cũ; với 2–6 ảnh không ô trống, không ảnh lặp ngoài ý muốn, không kéo giãn. |
| F03 | Tôi đổi kích thước theo điện thoại | Preset kích thước được nhóm theo iPhone/Android; mặc định generic 1080×2400, sửa tùy chọn. Khi đổi preset, toàn bộ bố cục tái tính; kiểm tra kích thước PNG đúng từng preset. Cho nhập kích thước dọc tùy chỉnh trong giới hạn bộ nhớ. |
| F04 | Tôi có wallpaper không bị đồng hồ che quá nhiều | Mặc định Lock Screen, khoảng trống phía trên cho đồng hồ/widgets; tab Home Screen tùy chọn. Preview có overlay mô phỏng UI hệ thống; file xuất không chứa đồng hồ, nút hay viền máy. Safe zone chỉ là ước tính, vì OS có thể zoom/crop, widget tùy người. |
| F05 | Tôi thêm lời khẳng định nếu muốn | Mặc định trống; tối đa 3 dòng/câu ngắn, có giới hạn ký tự; tự xuống dòng, hỗ trợ dấu tiếng Việt, không tràn/cắt chữ. Không nhập text vẫn tải được wallpaper. |
| F06 | Tôi nhận file ảnh vật lý | CTA “Lưu ảnh” luôn dễ thấy, một file PNG đúng pixel, không watermark/ZIP. Có loading/error/retry; chuẩn bị blob trước để khi nhấn có thể gọi native share nếu HTTPS và canShare hỗ trợ, fallback tải PNG bằng blob link hoặc mở ảnh để lưu thủ công. Không hứa auto-save vào Photos. Hiện hướng dẫn lưu và đặt nền theo thiết bị khi cần. |
| F07 | Tôi giữ ảnh cá nhân riêng tư | Không gửi ảnh hoặc text lên server; không đăng nhập, email gate, cookies theo dõi không cần thiết hoặc cloud library; trạng thái tồn tại trong phiên. Nút xóa/tạo mới có thể reset. Privacy notice mô tả đúng hành vi, kể cả logging thông thường của hosting. |
| F08 | Tôi dùng trên mobile không bị cản trở | iOS Safari và Android Chrome là browser gate; layout responsive 360–430px, nút dễ chạm, thao tác chính không cần cuộn nhiều, có focus cho desktop, lỗi ngay cạnh điểm thao tác. Nếu in-app browser không lưu được, hướng dẫn mở Safari/Chrome. |

### Device presets

Kích thước dưới đây là kích thước xuất ảnh dọc theo màn hình tham chiếu, không phải cam kết UI của mọi OS không crop. Ưu tiên theo hãng, cộng model ví dụ đã kiểm chứng.

| Preset | Rộng × cao (px) | Model tham chiếu |
|---|---:|---|
| iPhone Standard | 1170 × 2532 | iPhone 13/14 |
| iPhone Standard mới | 1179 × 2556 | iPhone 16 |
| iPhone Pro / 17 | 1206 × 2622 | iPhone 16 Pro, 17, 17 Pro, 18 Pro |
| iPhone Max | 1290 × 2796 | iPhone 15 Pro Max |
| iPhone Max mới | 1320 × 2868 | iPhone 17 Pro Max |
| Android FHD+ | 1080 × 2340 | Galaxy S24/S25 |
| Android QHD+ | 1440 × 3120 | Galaxy S24/S25 +/Ultra |
| Android universal (mặc định) | 1080 × 2400 | Tỷ lệ 20:9 tham chiếu cho Android khác, gồm Oppo/Xiaomi/Vivo; không khẳng định khớp từng model |
| Custom | Người dùng nhập | Thiết bị còn lại, tỷ lệ dọc hợp lệ; giới hạn tối đa khoảng 5 triệu pixel cho MVP |

Mở rộng preset iPhone Plus/mini/SE, các đời mới hơn, Samsung A, Oppo, Xiaomi, Pixel sau khi kiểm tra thông số chính hãng. Nguồn thông số:
- https://support.apple.com/vi-vn/111872
- https://support.apple.com/vi-vn/111850
- https://support.apple.com/en-euro/121029
- https://support.apple.com/en-us/121031
- https://support.apple.com/en-us/125089
- https://support.apple.com/en-us/125090
- https://support.apple.com/en-la/148590
- https://support.apple.com/vi-vn/111828
- https://support.apple.com/vi-vn/125091
- https://www.samsung.com/ae/support/mobile-devices/s25-series-comparison-with-s24-series/

**P1 (sau release):** 6–10 template, thay đổi palette nhẹ, đảo/thay ảnh, crop từng ô bằng tap nếu cần; thêm preset đã kiểm chứng, JPEG tùy chọn, hướng dẫn thiết bị nhiều hơn. Chỉ triển khai nếu cải thiện tỷ lệ export hoặc phản hồi thực tế.

**Out of scope:** login/sign-up, profile, gallery đã lưu, database, backend xử lý ảnh, AI tạo ảnh, freeform editor, layer, drag-and-drop bắt buộc, thanh toán, watermark, app native/PWA bắt buộc, social feed, ZIP, analytics chứa nội dung cá nhân.

## 7. Technology, risks & assumptions

- Static HTML/CSS/JavaScript hoặc giữ code prototype, Canvas 2D làm render engine; file được đọc cục bộ qua File/Object URL, resize khi cần, giới hạn bộ nhớ, giải phóng object URL và canvas không dùng. Dùng chung renderer cho preview và xuất file để WYSIWYG.
- HTTPS static hosting, không database/AI API/chi phí theo lượt render. Cấu hình cache hợp lý; tối ưu ảnh mẫu, preload tài nguyên cần. Không tải ảnh cá nhân lên CDN/host.
- Web Share API không có trên mọi browser; kiểm tra `navigator.canShare({files})` và fallback. https://developer.mozilla.org/en-US/docs/Web/API/Navigator/canShare
- Trình duyệt không tự đặt wallpaper. Người dùng chọn ảnh từ hệ điều hành: https://support.apple.com/en-gb/102638
- Ảnh 48MP/HEIC, browser memory, crop, iOS tải file và in-app browser là risk ưu tiên. Test ảnh thực tế trên máy, sử dụng downsample có kiểm soát, không tạo nhiều full-resolution canvas đồng thời.
- Bản prototype đang có Canvas, 3 layout, preset, PNG và ZIP; vẫn nhiều control, đang dùng text mẫu mặc định và cơ chế link download; cần refactor thành template-first, optional text, generic default, trực tiếp lưu PNG và fallback mobile. Kiểm tra cú pháp đã qua; chưa xác thực thực tế trên mobile, chưa public do lỗi Git ở lần triển khai trước. Không coi là production-ready.
- **Giả thuyết:** 5–6 ảnh phổ biến, template tốt giúp giảm thời gian đáng kể, người dùng muốn nhìn vision board hằng ngày, dùng miễn phí đủ để kiểm chứng. Chưa có bằng chứng người dùng trả tiền.
- Câu hỏi mở: đối tượng ngoài VN, ngôn ngữ mặc định, số ảnh thực tế, nhu cầu thêm crop, thiết bị cần bổ sung. Không chặn release miễn phí nếu test P0 đạt.

## 8. Release plan — tonight

**Tổng ước tính 2,5–4,5 giờ nếu tái sử dụng prototype, không tính sự cố hosting/HEIC.** Đây là soft launch nhỏ chứ không phải phát hành đại trà đã bảo đảm.

| Khối công việc | Thời gian | Output |
|---|---:|---|
| Chốt lựa chọn | 15 phút | Tên tạm, tiếng Việt, miễn phí, 3 template, 8 kích thước + custom |
| Refactor flow | 60–90 phút | 1 màn hình, picker, preview ngay, save sticky, text/preset optional, bỏ ZIP/controls phụ |
| Export hardening | 30–45 phút | PNG, share/fallback, ảnh lỗi, memory, safe zone |
| Mobile QA | 30–60 phút | Test trên iPhone Safari, Android Chrome; sửa blocker |
| Deploy, smoke test, chia sẻ | 15–30 phút | URL HTTPS public, kiểm tra ở tab ẩn danh không login, 5–10 người thử |

### Founder cần chuẩn bị

- [ ] 3 bộ ảnh thật (5–6 ảnh mỗi bộ: portrait, landscape, mixed; gồm ảnh iPhone HEIC nếu có).
- [ ] Chọn 3 template có gu; 1 tên/wordmark tạm và 1 câu positioning; không cần brand guideline.
- [ ] Máy iPhone và ít nhất một Android để test. Mượn thêm một Oppo/Xiaomi/Samsung nếu có.
- [ ] Một tài khoản hosting do founder quản lý (khác với yêu cầu không đăng nhập cho người dùng). Chấp nhận subdomain có sẵn; custom domain không bắt buộc. Xác nhận giới hạn gói trước khi public.
- [ ] Source code / thư mục build lưu trong Git hoặc máy, luôn có index.html ở root; có thể dùng Codex/VS Code.
- [ ] Một kênh góp ý (email hoặc form tùy chọn sau download), 5–10 người sẵn sàng test; thông báo privacy ngắn và chỉ dùng tài sản/font có quyền sử dụng.

### Hosting recommendation

Nhanh nhất tối nay: Netlify Drop (static upload, không cần Git). Chuẩn bị bản build đã test có index.html; founder truy cập https://app.netlify.com/drop, đăng nhập để lâu dài quản lý site, kéo thả thư mục output, mở URL HTTPS netlify.app đã tạo. Sau update, kéo thả phiên bản mới ở mục Deploys. Tài khoản owner không xuất hiện trong luồng người dùng. https://docs.netlify.com/manage/projects/add-new-project/

Phương án thay thế: Cloudflare Pages Direct Upload cho static build (folder/ZIP); lưu ý không đổi sang Git integration trên cùng project direct-upload. Cloudflare hiện khuyến nghị Workers Static Assets cho site mới và CLI: https://developers.cloudflare.com/pages/get-started/direct-upload/ . Có thể chọn ChatGPT Sites nếu xử lý được lỗi đồng bộ và xác nhận quyền public; link private không dùng làm public launch.

Không nhập credentials vào source; không cần domain, server, Supabase, Firebase, AI API key hay payment gateway tối nay. Domain và Git auto-deploy bổ sung sau.

### Go/no-go checklist

- [ ] Người lạ mở link HTTPS từ mobile/ẩn danh và dùng ngay, không gặp login.
- [ ] 5 và 6 ảnh, cũng như 2–4 ảnh, tạo đúng 3 template; ảnh ngang/dọc không méo, lỗi file được báo.
- [ ] PNG của từng preset có đúng kích thước; crop/clock safe-zone dự kiến; chữ Việt không lỗi; preview giống ảnh xuất.
- [ ] iPhone Safari thực sự lưu ảnh về Files/Photos thông qua đường dẫn tương thích; Android Chrome tải được PNG; trên cả hai mở ảnh và đặt wallpaper được.
- [ ] Download khi không có text; đổi template/preset rồi tải lại không chọn lại ảnh.
- [ ] Không tải ảnh/text lên network; kiểm tra DevTools khi chọn/tải.
- [ ] Không crash với bộ ảnh lớn; thao tác chính rõ trên 360–430px; link fallback browser hoạt động.
- [ ] Có contact/feedback và privacy notice. Không thu ảnh riêng tư trong ghi nhận lỗi.

Nếu lỗi xuất ảnh hoặc login chặn người lạ: **NO-GO**, chỉ test nội bộ. Nếu qua gate: share 5–10 tester và theo dõi lần xuất; sau 7 ngày quyết định thêm template/monetization hay dừng.

### Experiment sau launch

Quan sát 5 người làm lại từ ảnh có sẵn, không hướng dẫn. Hỏi họ lần gần nhất tạo wallpaper bằng cách nào và mất bao lâu, điểm nào khó nhất, có thực sự dùng wallpaper đã lưu hay không. Chỉ thử premium template/one-time pack khi đã có dấu hiệu nhu cầu; chưa đưa payment vào P0.

