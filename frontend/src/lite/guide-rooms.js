// opengym-vi: the rooms of the guide (lite/guide.jsx). p: [left %, top %, title, text] of the numbered marks on the picture.
import equip from './guide/equip.webp'
import plan from './guide/plan.webp'
import work from './guide/work.webp'
import lib from './guide/lib.webp'
import body from './guide/body.webp'
import prog from './guide/prog.webp'

export const ROOMS = [
  { t: "Máy của phòng gym", s: "Khai báo máy để app chọn bài hợp với bạn", img: equip, r: '390 / 430', w: "Trang chủ → bánh răng → Thiết bị", go: '/settings/equipment',
    p: [[11,92,"Thêm hồ sơ phòng gym","Đặt tên phòng gym rồi chọn máy ở đó, máy nào cũng có ảnh. Bài thiếu máy sẽ được lọc ra."],
      [11,17,"Bánh tạ","Nhập bánh tạ đang có, app chỉ cách lắp từng bên thanh đòn."],
      [11,32.5,"Tạ đơn","Chọn các mức tạ đơn bạn có, app gợi ý theo các mức đó."]] },
  { t: "Kế hoạch tuần", s: "Hôm nào tập gì", img: plan, r: '375 / 395', w: "Tab Kế hoạch", go: '/plan',
    p: [[50,18.5,"Kiểu lịch","Tuần cố định: mỗi thứ một buổi. Chu kỳ luân phiên: buổi bỏ lỡ vẫn chờ bạn."],
      [14,52,"Từng ngày","Chạm một ngày để đặt buổi tập hoặc đổi thành ngày nghỉ."],
      [66,52,"Nhóm cơ","Hình người cho biết buổi đó tập vào đâu."]] },
  { t: "Buổi tập", s: "Ghi từng hiệp, app lo phần còn lại", img: work, r: '375 / 333', w: "Tab Bắt đầu", go: '/workout',
    p: [[5,42.5,"Đề xuất mức tạ","App xem lần tập trước. Đủ số reps thì đề xuất tăng tạ."],
      [45,73,"Mức tạ và reps","Bấm − + hoặc chạm vào số để sửa."],
      [87,73,"Xong một hiệp","Chạm vòng tròn. Đồng hồ nghỉ tự chạy."]] },
  { t: "Cách tập từng bài", s: "300 bài có hướng dẫn tiếng Việt", img: lib, r: '375 / 170', w: "Tab Bài tập", go: '/library',
    p: [[72,56,"Tìm bài","Gõ tên Việt hoặc tên Anh. Chạm vào bài để xem ảnh động và từng bước."],
      [56,14.5,"Theo nhóm cơ","Chạm vào cơ trên hình người để xem các bài tập cơ đó."],
      [9,87,"Bộ lọc","Lọc theo loại bài và dụng cụ."]] },
  { t: "Cân nặng và số đo", s: "Xem cơ thể thay đổi", img: body, r: '375 / 485', w: "Tab Thống kê → Cơ thể", go: '/stats?section=body',
    p: [[94,7.5,"Ghi cân nặng","Ghi một lần mỗi tuần là đủ để thấy xu hướng."],
      [52,7.5,"Mục tiêu","Đặt cân nặng muốn đạt. Đường đứt nét trên biểu đồ là mục tiêu."],
      [50,85.5,"Số đo và ảnh","Vòng eo, ngực, tay và ảnh tiến trình. Ảnh chỉ nằm trên máy của bạn."]] },
  { t: "Tiến bộ và streak", s: "Bạn chăm và khỏe lên tới đâu", img: prog, r: '375 / 335', w: "Tab Thống kê", go: '/stats',
    p: [[32,18.5,"Chuỗi tuần","Số tuần liên tiếp có ít nhất một buổi tập."],
      [60,44,"Huy hiệu","Mở khóa khi chuỗi đạt 4, 12, 26 tuần…"],
      [72,63,"Mốc kế tiếp","Còn bao nhiêu tuần nữa tới huy hiệu sau. Kéo xuống để xem mức tạ tăng theo thời gian."]] },
  { t: "Dữ liệu và đồng bộ", s: "Đổi máy không mất gì", img: null, r: '', w: "Home → Đồng bộ", go: '',
    p: [[0,0,"Lưu ngay trên máy","Mất mạng vẫn tập và ghi bình thường."],
      [0,0,"Nhiều máy","Vào Home → Đồng bộ và kết nối các máy, lịch sử tập sẽ đi theo."],
      [0,0,"Mỗi người một tài khoản","Dùng chung tài khoản thì dữ liệu tập sẽ gộp vào nhau."]] },
]

// Flat drawings of the first six rooms, drawn for this guide (viewBox 0 0 176 99).
export const ART = [
  "<rect x=\"42\" y=\"14\" width=\"6\" height=\"82\" fill=\"#272b30\"/><rect x=\"98\" y=\"14\" width=\"6\" height=\"82\" fill=\"#272b30\"/><rect x=\"38\" y=\"10\" width=\"70\" height=\"7\" fill=\"#272b30\"/><path d=\"M73 17V34\" stroke=\"#272b30\" stroke-width=\"2\"/><path d=\"M54 38Q73 28 92 38\" fill=\"none\" stroke=\"#272b30\" stroke-width=\"4\" stroke-linecap=\"round\"/><g fill=\"#ffb61e\"><rect x=\"58\" y=\"56\" width=\"30\" height=\"7\"/><rect x=\"58\" y=\"65\" width=\"30\" height=\"7\"/></g><g fill=\"#ced4da\"><rect x=\"58\" y=\"74\" width=\"30\" height=\"7\"/><rect x=\"58\" y=\"83\" width=\"30\" height=\"7\"/></g><rect x=\"122\" y=\"30\" width=\"32\" height=\"42\" fill=\"#fff\" stroke=\"#272b30\" stroke-width=\"3\"/><path d=\"M128 41l3 3 5-6M128 53l3 3 5-6\" fill=\"none\" stroke=\"#2d9da6\" stroke-width=\"2.500\"/><path d=\"M140 42h8M140 54h8M128 64h20\" stroke=\"#ced4da\" stroke-width=\"3\"/>",
  "<rect x=\"30\" y=\"16\" width=\"116\" height=\"70\" fill=\"#fff\" stroke=\"#272b30\" stroke-width=\"3\"/><rect x=\"30\" y=\"16\" width=\"116\" height=\"14\" fill=\"#272b30\"/><g fill=\"#ced4da\"><rect x=\"37\" y=\"37\" width=\"11\" height=\"11\"/><rect x=\"37\" y=\"52\" width=\"11\" height=\"11\"/><rect x=\"37\" y=\"67\" width=\"11\" height=\"11\"/><rect x=\"52\" y=\"37\" width=\"11\" height=\"11\"/><rect x=\"52\" y=\"52\" width=\"11\" height=\"11\"/><rect x=\"52\" y=\"67\" width=\"11\" height=\"11\"/><rect x=\"67\" y=\"37\" width=\"11\" height=\"11\"/><rect x=\"67\" y=\"52\" width=\"11\" height=\"11\"/><rect x=\"67\" y=\"67\" width=\"11\" height=\"11\"/><rect x=\"82\" y=\"37\" width=\"11\" height=\"11\"/><rect x=\"82\" y=\"52\" width=\"11\" height=\"11\"/><rect x=\"82\" y=\"67\" width=\"11\" height=\"11\"/><rect x=\"97\" y=\"37\" width=\"11\" height=\"11\"/><rect x=\"97\" y=\"52\" width=\"11\" height=\"11\"/><rect x=\"97\" y=\"67\" width=\"11\" height=\"11\"/><rect x=\"112\" y=\"37\" width=\"11\" height=\"11\"/><rect x=\"112\" y=\"52\" width=\"11\" height=\"11\"/><rect x=\"112\" y=\"67\" width=\"11\" height=\"11\"/><rect x=\"127\" y=\"37\" width=\"11\" height=\"11\"/><rect x=\"127\" y=\"52\" width=\"11\" height=\"11\"/><rect x=\"127\" y=\"67\" width=\"11\" height=\"11\"/></g><g fill=\"#ffb61e\"><rect x=\"37\" y=\"37\" width=\"11\" height=\"11\"/><rect x=\"37\" y=\"52\" width=\"11\" height=\"11\"/><rect x=\"37\" y=\"67\" width=\"11\" height=\"11\"/><rect x=\"67\" y=\"37\" width=\"11\" height=\"11\"/><rect x=\"67\" y=\"52\" width=\"11\" height=\"11\"/><rect x=\"67\" y=\"67\" width=\"11\" height=\"11\"/><rect x=\"97\" y=\"37\" width=\"11\" height=\"11\"/><rect x=\"97\" y=\"52\" width=\"11\" height=\"11\"/><rect x=\"97\" y=\"67\" width=\"11\" height=\"11\"/></g><path d=\"M54 10v10M122 10v10\" stroke=\"#272b30\" stroke-width=\"4\"/>",
  "<circle cx=\"146\" cy=\"26\" r=\"14\" fill=\"#fff\" stroke=\"#272b30\" stroke-width=\"3\"/><path d=\"M146 26V17M146 26l6 4\" stroke=\"#d5546d\" stroke-width=\"2.500\" stroke-linecap=\"round\"/><path d=\"M50 44v52M96 44v52\" stroke=\"#272b30\" stroke-width=\"5\"/><rect x=\"16\" y=\"40\" width=\"114\" height=\"4\" fill=\"#272b30\"/><g fill=\"#ffb61e\"><rect x=\"24\" y=\"24\" width=\"9\" height=\"36\"/><rect x=\"113\" y=\"24\" width=\"9\" height=\"36\"/></g><g fill=\"#272b30\"><rect x=\"17\" y=\"30\" width=\"6\" height=\"24\"/><rect x=\"123\" y=\"30\" width=\"6\" height=\"24\"/></g><rect x=\"46\" y=\"70\" width=\"84\" height=\"8\" rx=\"2\" fill=\"#272b30\"/><path d=\"M118 78v18M60 78v18\" stroke=\"#272b30\" stroke-width=\"5\"/>",
  "<rect x=\"30\" y=\"10\" width=\"116\" height=\"66\" fill=\"#272b30\"/><path d=\"M74 76h28l5 20H69z\" fill=\"#272b30\"/><rect x=\"36\" y=\"16\" width=\"104\" height=\"54\" fill=\"#fff\"/><g stroke=\"#272b30\" stroke-width=\"4\" stroke-linecap=\"round\" fill=\"none\"><path d=\"M72 39v13M72 52l-8 14M72 52l8 14M72 41l-12-9M72 41l12-9\"/></g><circle cx=\"72\" cy=\"31\" r=\"5\" fill=\"#272b30\"/><path d=\"M50 30h44\" stroke=\"#ffb61e\" stroke-width=\"4\"/><path d=\"M50 23v14M94 23v14\" stroke=\"#ffb61e\" stroke-width=\"6\"/><path d=\"M108 34l18 10-18 10z\" fill=\"#2d9da6\"/>",
  "<rect x=\"34\" y=\"82\" width=\"64\" height=\"14\" rx=\"3\" fill=\"#272b30\"/><rect x=\"62\" y=\"34\" width=\"8\" height=\"50\" fill=\"#272b30\"/><circle cx=\"66\" cy=\"28\" r=\"19\" fill=\"#fff\" stroke=\"#272b30\" stroke-width=\"4\"/><path d=\"M66 28l9-9\" stroke=\"#d5546d\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M53 28h3M76 28h3M66 15v3\" stroke=\"#272b30\" stroke-width=\"2\"/><circle cx=\"130\" cy=\"66\" r=\"17\" fill=\"#ffb61e\" stroke=\"#272b30\" stroke-width=\"3\"/><circle cx=\"130\" cy=\"66\" r=\"5\" fill=\"#272b30\"/><path d=\"M130 83h26v13\" fill=\"none\" stroke=\"#ffb61e\" stroke-width=\"7\"/><path d=\"M138 80v6M145 80v6M152 80v6\" stroke=\"#272b30\" stroke-width=\"2\"/>",
  "<rect x=\"22\" y=\"14\" width=\"82\" height=\"58\" fill=\"#fff\" stroke=\"#272b30\" stroke-width=\"3\"/><g fill=\"#2d9da6\"><rect x=\"32\" y=\"52\" width=\"10\" height=\"14\"/><rect x=\"48\" y=\"44\" width=\"10\" height=\"22\"/><rect x=\"64\" y=\"35\" width=\"10\" height=\"31\"/><rect x=\"80\" y=\"24\" width=\"10\" height=\"42\"/></g><path d=\"M118 34h28v12a14 14 0 0 1-28 0z\" fill=\"#ffb61e\"/><path d=\"M118 38h-8q0 13 10 14M146 38h8q0 13-10 14\" fill=\"none\" stroke=\"#ffb61e\" stroke-width=\"4\"/><path d=\"M132 60v14\" stroke=\"#272b30\" stroke-width=\"5\"/><rect x=\"118\" y=\"74\" width=\"28\" height=\"7\" fill=\"#272b30\"/><rect x=\"110\" y=\"81\" width=\"44\" height=\"15\" fill=\"#ced4da\"/>",
]
