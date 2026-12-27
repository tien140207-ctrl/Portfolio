// Portfolio cá nhân — Nguyễn Văn Tiến (JavaScript thuần)
const DU_LIEU_DU_AN = {
    "du-an-1": {
        tieuDe: "Website Portfolio Cá Nhân",
        nguon: "Đồ án cuối kỳ Học phần Thiết kế Web — Hoàn thiện 100%.",
        baiToan: "Xây dựng trang web hồ sơ cá nhân chuẩn HTML5 ngữ nghĩa, hiển thị mượt mà trên điện thoại, tablet và máy tính mà không dùng thư viện ngoài.",
        chucNang: "Chuyển giao diện Nâu sáng / Nâu đậm lưu localStorage, menu mobile thu gọn, lọc dự án theo nhóm, hộp thoại chi tiết (đóng bằng nút và phím Escape), kiểm tra biểu mẫu 4 điều kiện và cuộn về đầu trang.",
        dongGop: "Tự tổ chức cấu trúc 3 file riêng (HTML, CSS, JS), viết toàn bộ 6 hàm JavaScript thuần và triển khai lên GitHub Pages.",
        khoKhan: "Cân chỉnh bố cục 3 mốc màn hình (390px, 768px, 1280px) không bị tràn ngang; đã xử lý bằng Flexbox, CSS Grid và @media.",
        ketQua: "Hoàn thành đầy đủ 100% tiêu chí đề tài và nắm vững quy trình xây dựng web thuần ngoại tuyến."
    },
    "du-an-2": {
        tieuDe: "Web Giáng Sinh 3D Tương Tác Cử Chỉ Tay",
        nguon: "Dự án thực hành Web sáng tạo cá nhân — Hoàn thiện 100%.",
        baiToan: "Tạo một trang web thiệp Giáng Sinh 3D sinh động, cho phép người xem tương tác trực tiếp bằng cử chỉ bàn tay qua webcam kết hợp âm nhạc.",
        chucNang: "Cây thông Noel 3D tạo từ hơn 2.400 hạt ánh sáng, xoay vòng 5 ảnh Giáng Sinh, nhận diện cử chỉ Xòe tay / Chụm ngón / Nắm tay bằng MediaPipe Hands và có bộ nút bấm dự phòng khi không có camera.",
        dongGop: "Dọn dẹp cấu trúc mã nguồn, thiết kế bộ 5 hình ảnh Giáng Sinh đồng bộ, tích hợp nhạc nền Snowman.mp3 và bổ sung chế độ điều khiển dự phòng.",
        khoKhan: "Trình duyệt chặn tự phát âm thanh và dễ lỗi khi máy không có webcam; đã xử lý bằng nút Bắt đầu kích hoạt audio và khối catch chuyển sang điều khiển bằng chuột/nút.",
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

    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("che-do-toi");
        nut.textContent = "☀ Nâu sáng";
    }

    nut.addEventListener("click", function () {
        if (document.body.classList.contains("che-do-toi")) {
            document.body.classList.remove("che-do-toi");
            localStorage.setItem("theme", "light");
            nut.textContent = "☾ Nâu đậm";
        } else {
            document.body.classList.add("che-do-toi");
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
        if (menu.classList.contains("dang-mo")) {
            menu.classList.remove("dang-mo");
            nut.textContent = "☰";
        } else {
            menu.classList.add("dang-mo");
            nut.textContent = "✕";
        }
    });
}

// 3. Lọc dự án theo nhóm (vòng for + if/else cơ bản)
function xuLyLocDuAn() {
    const cacNut = document.querySelectorAll(".nut-loc");
    const cacThe = document.querySelectorAll(".the-du-an");

    for (let i = 0; i < cacNut.length; i++) {
        cacNut[i].addEventListener("click", function () {
            const nhomChon = cacNut[i].getAttribute("data-loc");

            for (let j = 0; j < cacNut.length; j++) {
                cacNut[j].classList.remove("dang-chon");
            }
            cacNut[i].classList.add("dang-chon");

            for (let k = 0; k < cacThe.length; k++) {
                const nhomThe = cacThe[k].getAttribute("data-nhom");
                if (nhomChon === "tat-ca" || nhomThe === nhomChon) {
                    cacThe[k].classList.remove("an");
                } else {
                    cacThe[k].classList.add("an");
                }
            }
        });
    }
}

// 4. Mở & đóng hộp thoại chi tiết dự án (bằng nút ✕ và phím Escape)
function xuLyHopThoai() {
    const modal = document.getElementById("hop-thoai");
    const nutDong = document.getElementById("nut-dong");
    const cacNutXem = document.querySelectorAll(".nut-chi-tiet");

    for (let i = 0; i < cacNutXem.length; i++) {
        cacNutXem[i].addEventListener("click", function () {
            const idDuAn = cacNutXem[i].getAttribute("data-id");
            const d = DU_LIEU_DU_AN[idDuAn];

            document.getElementById("modal-tieu-de").textContent = d.tieuDe;
            document.getElementById("m-nguon").textContent = d.nguon;
            document.getElementById("m-bai-toan").textContent = d.baiToan;
            document.getElementById("m-chuc-nang").textContent = d.chucNang;
            document.getElementById("m-dong-gop").textContent = d.dongGop;
            document.getElementById("m-kho-khan").textContent = d.khoKhan;
            document.getElementById("m-ket-qua").textContent = d.ketQua;
            modal.classList.add("hien");
        });
    }

    nutDong.addEventListener("click", function () {
        modal.classList.remove("hien");
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
            modal.classList.remove("hien");
        }
    });
}

// 5. Kiểm tra biểu mẫu liên hệ (4 điều kiện, không dùng Regex phức tạp)
function xuLyBieuMau() {
    const form = document.getElementById("form-lien-he");
    const oTen = document.getElementById("ho-ten");
    const oEmail = document.getElementById("email");
    const oChuDe = document.getElementById("chu-de");
    const oNoiDung = document.getElementById("noi-dung");
    const thongBao = document.getElementById("thong-bao-form");

    function baoLoi(o, idLoi, chuoi) {
        document.getElementById(idLoi).textContent = chuoi;
        if (chuoi !== "") {
            o.classList.add("co-loi");
        } else {
            o.classList.remove("co-loi");
        }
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

        const email = oEmail.value.trim();
        const viTriA = email.indexOf("@");
        const viTriCham = email.lastIndexOf(".");
        if (viTriA < 1 || viTriCham < viTriA + 2 || viTriCham === email.length - 1 || email.includes(" ")) {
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
