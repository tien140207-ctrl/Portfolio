const DU_LIEU_DU_AN = {
    "du-an-1": {
        tieuDe: "Website Portfolio Cá Nhân",
        nguon: "Đồ án cuối kỳ Học phần Thiết kế Web — Hoàn thiện 100%.",
        baiToan: "Xây dựng trang web hồ sơ cá nhân chuẩn HTML5 ngữ nghĩa, hiển thị mượt mà trên điện thoại, tablet và máy tính mà không dùng thư viện ngoài.",
        chucNang: "Chuyển giao diện Nâu sáng / Nâu đậm lưu localStorage, menu mobile thu gọn, lọc dự án theo nhóm, hộp thoại chi tiết (đóng bằng nút và phím Escape), kiểm tra biểu mẫu 4 điều kiện và cuộn về đầu trang.",
        dongGop: "Tự tổ chức cấu trúc mã nguồn, gộp nhóm CSS theo biến màu, viết toàn bộ 6 hàm JavaScript thuần và triển khai lên GitHub Pages.",
        khoKhan: "Xử lý bố cục dự án nổi bật toàn hàng khi xem Tất cả nhưng vẫn cân đối khi bấm lọc; đã khắc phục bằng class trạng thái dang-loc kết hợp CSS Grid.",
        ketQua: "Hoàn thành đầy đủ 100% tiêu chí đề tài và làm chủ quy trình xây dựng web thuần từ đầu đến cuối."
    },
    "du-an-2": {
        tieuDe: "Web Giáng Sinh 3D Tương Tác Cử Chỉ Tay",
        nguon: "Dự án thực hành Web sáng tạo cá nhân — Hoàn thiện 100%.",
        baiToan: "Tạo một trang web thiệp Giáng Sinh 3D sinh động, cho phép người xem tương tác trực tiếp bằng cử chỉ bàn tay qua webcam kết hợp âm nhạc.",
        chucNang: "Cây thông Noel 3D tạo từ hơn 2.400 hạt ánh sáng, xoay vòng 5 ảnh Giáng Sinh, nhận diện cử chỉ Xòe tay / Chụm ngón / Nắm tay bằng MediaPipe Hands và có bộ nút bấm dự phòng khi không có camera.",
        dongGop: "Dọn dẹp cấu trúc mã nguồn, thiết kế bộ 5 hình ảnh Giáng Sinh đồng bộ, tích hợp nhạc nền Snowman.mp3, sửa tỷ lệ khung preview camera và bổ sung cơ chế điều khiển dự phòng.",
        khoKhan: "Trình duyệt chặn tự phát âm thanh và dễ lỗi khi máy không có webcam; đã xử lý bằng nút Bắt đầu kích hoạt audio và khối catch chuyển mượt sang điều khiển bằng chuột/nút.",
        ketQua: "Triển khai chạy ổn định trên GitHub Pages, nâng cao kỹ năng kết hợp Canvas, WebGL và xử lý sự kiện JavaScript."
    },
    "du-an-3": {
        tieuDe: "Quản Lý Sách Thư Viện (Java OOP)",
        nguon: "Bài tập tuần 9 — Học phần Lập trình hướng đối tượng Java (Hoàn thiện 100%).",
        baiToan: "Quản lý danh sách sách giáo khoa (tính tiền theo tình trạng mới/cũ) và sách tham khảo (tính thêm thuế) trong cùng một danh sách chung.",
        chucNang: "Nhập/xuất danh sách dùng ArrayList<Sach>, tính tổng thành tiền từng loại sách và tính trung bình cộng đơn giá các sách tham khảo.",
        dongGop: "Xây dựng giao diện IThanhtien, lớp trừu tượng Sach, hai lớp con SachGK, SachTK và lớp quản lý QuanLySach, đồng thời đẩy mã nguồn lên GitHub.",
        khoKhan: "Xử lý tính đa hình khi duyệt chung danh sách hai loại sách; đã áp dụng toán tử instanceof kết hợp ghi đè phương thức tinhThanhTien().",
        ketQua: "Chương trình biên dịch và chạy chính xác mọi trường hợp kiểm thử, nắm vững kế thừa, lớp trừu tượng và đa hình trong OOP."
    }
};

// 1. Chuyển giao diện Nâu sáng (mặc định) / Nâu đậm & lưu localStorage
function xuLySangToi() {
    const nut = document.getElementById("nut-giao-dien");
    const html = document.documentElement;

    if (localStorage.getItem("theme") === "dark") {
        html.setAttribute("data-theme", "dark");
        nut.textContent = "☀ Nâu sáng";
    }

    nut.addEventListener("click", function () {
        const dangToi = html.getAttribute("data-theme") === "dark";
        if (dangToi) {
            html.removeAttribute("data-theme");
            localStorage.setItem("theme", "light");
            nut.textContent = "☾ Nâu đậm";
        } else {
            html.setAttribute("data-theme", "dark");
            localStorage.setItem("theme", "dark");
            nut.textContent = "☀ Nâu sáng";
        }
    });
}

// 2. Menu thu gọn trên điện thoại
function xuLyMenuMobile() {
    const nut = document.getElementById("nut-menu");
    const menu = document.getElementById("menu-chinh");

    nut.addEventListener("click", function () {
        const dangMo = menu.classList.toggle("dang-mo");
        nut.textContent = dangMo ? "✕" : "☰";
    });

    menu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            menu.classList.remove("dang-mo");
            nut.textContent = "☰";
        });
    });
}

// 3. Lọc dự án theo nhóm
function xuLyLocDuAn() {
    const cacNut = document.querySelectorAll(".nut-loc");
    const cacThe = document.querySelectorAll(".the-du-an");
    const luoi = document.getElementById("luoi-du-an");

    cacNut.forEach(function (nut) {
        nut.addEventListener("click", function () {
            const nhomChon = nut.getAttribute("data-loc");
            cacNut.forEach(function (n) { n.classList.remove("dang-chon"); });
            nut.classList.add("dang-chon");
            luoi.classList.toggle("dang-loc", nhomChon !== "tat-ca");

            cacThe.forEach(function (the) {
                const khop = nhomChon === "tat-ca" || the.getAttribute("data-nhom") === nhomChon;
                the.classList.toggle("an", !khop);
            });
        });
    });
}

// 4. Mở & đóng chi tiết dự án (nút đóng, phím Escape và bấm ra ngoài)
function xuLyHopThoai() {
    const modal = document.getElementById("hop-thoai");
    const nutDong = document.getElementById("nut-dong");

    document.querySelectorAll(".nut-chi-tiet").forEach(function (nut) {
        nut.addEventListener("click", function () {
            const d = DU_LIEU_DU_AN[nut.getAttribute("data-id")];
            document.getElementById("modal-tieu-de").textContent = d.tieuDe;
            document.getElementById("m-nguon").textContent = d.nguon;
            document.getElementById("m-bai-toan").textContent = d.baiToan;
            document.getElementById("m-chuc-nang").textContent = d.chucNang;
            document.getElementById("m-dong-gop").textContent = d.dongGop;
            document.getElementById("m-kho-khan").textContent = d.khoKhan;
            document.getElementById("m-ket-qua").textContent = d.ketQua;
            modal.hidden = false;
        });
    });

    nutDong.addEventListener("click", function () { modal.hidden = true; });
    modal.addEventListener("click", function (e) {
        if (e.target === modal) modal.hidden = true;
    });
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") modal.hidden = true;
    });
}

// 5. Kiểm tra biểu mẫu liên hệ
function xuLyBieuMau() {
    const form = document.getElementById("form-lien-he");
    const oTen = document.getElementById("ho-ten");
    const oEmail = document.getElementById("email");
    const oChuDe = document.getElementById("chu-de");
    const oNoiDung = document.getElementById("noi-dung");
    const thongBao = document.getElementById("thong-bao-form");
    const mauEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function baoLoi(o, idLoi, chuoi) {
        document.getElementById(idLoi).textContent = chuoi;
        o.classList.toggle("co-loi", chuoi !== "");
    }

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        let hopLe = true;

        if (oTen.value.trim() === "") {
            baoLoi(oTen, "loi-ho-ten", "Vui lòng nhập họ tên.");
            hopLe = false;
        } else {
            baoLoi(oTen, "loi-ho-ten", "");
        }

        if (!mauEmail.test(oEmail.value.trim())) {
            baoLoi(oEmail, "loi-email", "Email chưa đúng định dạng cơ bản.");
            hopLe = false;
        } else {
            baoLoi(oEmail, "loi-email", "");
        }

        if (oChuDe.value.trim().length < 5) {
            baoLoi(oChuDe, "loi-chu-de", "Chủ đề phải có ít nhất 5 ký tự.");
            hopLe = false;
        } else {
            baoLoi(oChuDe, "loi-chu-de", "");
        }

        if (oNoiDung.value.trim().length < 20) {
            baoLoi(oNoiDung, "loi-noi-dung", "Nội dung phải có ít nhất 20 ký tự.");
            hopLe = false;
        } else {
            baoLoi(oNoiDung, "loi-noi-dung", "");
        }

        if (hopLe) {
            thongBao.textContent = "Dữ liệu đã nhập hợp lệ. Đây là biểu mẫu mô phỏng, thông tin chưa được gửi.";
            thongBao.classList.add("hien");
        } else {
            thongBao.classList.remove("hien");
        }
    });
}

// 6. Nút về đầu trang
function xuLyLenDau() {
    document.getElementById("nut-len-dau").addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

xuLySangToi();
xuLyMenuMobile();
xuLyLocDuAn();
xuLyHopThoai();
xuLyBieuMau();
xuLyLenDau();
