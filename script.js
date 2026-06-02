// ==================== 1. XỬ LÝ QUẢN LÝ HỒ SƠ SINH VIÊN ====================
const studentForm = document.getElementById("student-form");
const studentTableBody = document.querySelector("#student-table tbody");

// Mảng lưu trữ danh sách sinh viên ảo
let studentsList = [
  {
    id: "SV001",
    name: "Nguyễn Văn Anh",
    email: "anh.nv@gmail.com",
    phone: "0912345678",
  },
  {
    id: "SV002",
    name: "Trần Thị Bình",
    email: "binh.tt@gmail.com",
    phone: "0987654321",
  },
];

// Hàm hiển thị danh sách sinh viên lên bảng table
function renderStudents() {
  studentTableBody.innerHTML = ""; // Xóa sạch bảng cũ

  studentsList.forEach((student, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.phone}</td>
            <td>
                <button class="btn btn-delete" onclick="deleteStudent(${index})">Xóa</button>
            </td>
        `;
    studentTableBody.appendChild(row);
  });
}

// Hàm thêm sinh viên mới khi submit form
studentForm.addEventListener("submit", function (e) {
  e.preventDefault(); // Ngăn trang web tải lại dữ liệu khi nhấn submit

  const newStudent = {
    id: document.getElementById("student-id").value,
    name: document.getElementById("student-name").value,
    email: document.getElementById("student-email").value,
    phone: document.getElementById("student-phone").value,
  };

  // Kiểm tra trùng mã sinh viên trùng lặp
  const isDuplicate = studentsList.some((st) => st.id === newStudent.id);
  if (isDuplicate) {
    alert("Mã số sinh viên này đã tồn tại!");
    return;
  }

  studentsList.push(newStudent); // Thêm vào mảng dữ liệu
  renderStudents(); // Cập nhật lại giao diện bảng
  studentForm.reset(); // Xóa sạch dữ liệu vừa nhập trên các ô input
});

// Hàm xóa sinh viên được gọi bằng thuộc tính onclick trực tiếp trong thẻ html
function deleteStudent(index) {
  if (confirm("Bạn có chắc chắn muốn xóa hồ sơ sinh viên này không?")) {
    studentsList.splice(index, 1);
    renderStudents();
  }
}

// ==================== 2. XỬ LÝ NHẬP ĐIỂM TÍNH GPA ====================
document.getElementById("btn-calc-gpa").addEventListener("click", function () {
  // Lấy giá trị điểm từ form
  const math = parseFloat(document.getElementById("score-math").value);
  const programming = parseFloat(
    document.getElementById("score-programming").value
  );
  const english = parseFloat(document.getElementById("score-english").value);

  // Kiểm tra tính hợp lệ của dữ liệu đầu vào
  if (isNaN(math) || isNaN(programming) || isNaN(english)) {
    alert("Vui lòng nhập đầy đủ điểm số của cả 3 môn học!");
    return;
  }
  if (
    math < 0 ||
    math > 10 ||
    programming < 0 ||
    programming > 10 ||
    english < 0 ||
    english > 10
  ) {
    alert("Điểm số hợp lệ phải nằm trong khoảng từ 0 đến 10!");
    return;
  }

  // 1. Tính GPA Hệ 10 (Trung bình cộng đơn giản)
  const gpa10 = (math + programming + english) / 3;

  // 2. Chuyển đổi và tính toán nhanh sang GPA Hệ 4 dựa theo thang điểm 10 cá nhân từng môn
  const convertToH4 = (score) => {
    if (score >= 8.5) return 4.0;
    if (score >= 7.0) return 3.0;
    if (score >= 5.5) return 2.0;
    if (score >= 4.0) return 1.0;
    return 0.0;
  };
  const gpa4 =
    (convertToH4(math) + convertToH4(programming) + convertToH4(english)) / 3;

  // 3. Xếp loại học lực căn cứ trên GPA hệ 10
  let classification = "";
  let badgeClass = "";

  if (gpa10 >= 9.0) {
    classification = "Xuất Sắc";
    badgeClass = "xuatsac";
  } else if (gpa10 >= 8.0) {
    classification = "Giỏi";
    badgeClass = "gioi";
  } else if (gpa10 >= 6.5) {
    classification = "Khá";
    badgeClass = "kha";
  } else if (gpa10 >= 5.0) {
    classification = "Trung Bình";
    badgeClass = "trungbinh";
  } else {
    classification = "Yếu / Kém";
    badgeClass = "yeu";
  }

  // Hiển thị kết quả xử lý ra giao diện HTML
  document.getElementById("res-gpa10").innerText = gpa10.toFixed(2);
  document.getElementById("res-gpa4").innerText = gpa4.toFixed(2);

  const classBadge = document.getElementById("res-classification");
  classBadge.innerText = classification;
  classBadge.className = `badge ${badgeClass}`; // Thay đổi màu sắc nhãn xếp loại động
});

// Chạy hiển thị danh sách mặc định lần đầu tiên khi tải trang
renderStudents();
