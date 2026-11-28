let so = Math.floor(Math.random()*100)+1
function vao() {
    location.href = "vao.html";
}
function chay(nut) {
    const loichuc=[
        "chúc mọi người an khang, thịnh vượng",
        "chúc mọi người làm ăn phát đạt",
        "chúc mọi người tiền vào như nước",
        "chúc mọi người cuộc đời thuận lợi",
        "chúc mọi người quan hệ đầy mình",
        "chúc mọi người mãi mãi giàu sang",
        "chúc mọi người luôn luôn hạnh phúc",
        "chúc mọi người vô lo vô nghĩ",
        "chúc mọi người luôn luôn mạnh khỏe"
    ]
    if (nut.value === "1") {
        alert(loichuc[0])
        document.getElementById("nut1").style.display = "none";
    }
    if (nut.value=== "2") {
        alert(loichuc[1]);
        document.getElementById("nut2").style.display = "none";
    }
    if (nut.value=== "3") {
        alert(loichuc[2]);
        document.getElementById("nut3").style.display = "none";
    }
    if (nut.value=== "4") {
        alert(loichuc[3]);
        document.getElementById("nut4").style.display = "none";
    }
    if (nut.value=== "5") {
        alert(loichuc[4]);
        document.getElementById("nut5").style.display = "none";
    }
    if (nut.value=== "6") {
        alert(loichuc[5]);
        document.getElementById("nut6").style.display = "none";
    }
    if (nut.value=== "7") {
        alert(loichuc[6])
        document.getElementById("nut7").style.display = "none";
    }
    if (nut.value=== "8") {
        alert(loichuc[7]);
        document.getElementById("nut8").style.display = "none";
    }
    if (nut.value=== "9") {
        alert(loichuc[8]);
        document.getElementById("nut9").style.display = "none";
    }
    location.href = "bocque.html";
}
function gieoque() {
    let so = Math.floor(Math.random() * 10);

    const cacque = [
        {ten: "Long Vân Khởi Hội", loigiai: "Vận may hội tụ, mọi việc thuận lợi.", loai: "Đại cát"},
        {ten: "Kim Ngọc Mãn Đường", loigiai: "Tài lộc dồi dào, cuộc sống sung túc.", loai: "Đại cát"},
        {ten: "Vạn Sự Như Ý", loigiai: "Những dự định có cơ hội thành công.", loai: "Đại cát"},
        {ten: "Phúc Lộc Song Toàn", loigiai: "Gia đình hạnh phúc, tài lộc đủ đầy.", loai: "Đại cát"},
        {ten: "Cát Tường Như Ý", loigiai: "Năm mới gặp nhiều điều tốt lành.", loai: "Đại cát"},
        {ten: "Thiên Thời Địa Lợi", loigiai: "Gặp đúng cơ hội, làm gì cũng thuận lợi.", loai: "Đại cát"},
        {ten: "Hoa Khai Phú Quý", loigiai: "Có nhiều niềm vui và cơ hội mới.", loai: "Thượng cát"},
        {ten: "Mã Đáo Thành Công", loigiai: "Kiên trì sẽ đạt được mục tiêu.", loai: "Thượng cát"},
        {ten: "Phúc Tinh Cao Chiếu", loigiai: "Gặp được người tốt giúp đỡ.", loai: "Thượng cát"},
        {ten: "Xuân Phong Đắc Ý", loigiai: "Tinh thần vui vẻ, mọi chuyện tiến triển tốt.", loai: "Thượng cát"},
        {ten: "Tài Nguyên Quảng Tiến", loigiai: "Có cơ hội phát triển tài chính.", loai: "Thượng cát"},
        {ten: "An Khang Thịnh Vượng", loigiai: "Sức khỏe tốt, cuộc sống bình an.", loai: "Thượng cát"},
        {ten: "Bình An Tự Tại", loigiai: "Một năm yên bình, ít sóng gió.", loai: "Trung cát"},
        {ten: "Tiệm Nhập Giai Cảnh", loigiai: "Mọi thứ tốt dần lên theo thời gian.", loai: "Trung cát"},
        {ten: "Tích Tiểu Thành Đại", loigiai: "Thành công đến từ những điều nhỏ bé.", loai: "Trung cát"},
        {ten: "Quý Nhân Tương Trợ", loigiai: "Có người hỗ trợ khi cần thiết.", loai: "Trung cát"},
        {ten: "Học Hải Vô Nhai", loigiai: "Chăm chỉ học tập sẽ tiến bộ.", loai: "Trung cát"},
        {ten: "Tâm An Vạn Sự An", loigiai: "Giữ tinh thần thoải mái, mọi việc dễ dàng hơn.", loai: "Trung cát"},
        {ten: "Chậm Mà Chắc", loigiai: "Đừng vội vàng, hãy kiên trì.", loai: "Tiểu cát"},
        {ten: "Khổ Tận Cam Lai", loigiai: "Khó khăn rồi sẽ qua.", loai: "Tiểu cát"},
        {ten: "Tự Lực Cánh Sinh", loigiai: "Thành quả phụ thuộc vào nỗ lực của bản thân.", loai: "Tiểu cát"},
        {ten: "Vượt Sóng Ra Khơi", loigiai: "Đừng ngại thử thách mới.", loai: "Tiểu cát"},
        {ten: "Gieo Nhân Gặt Quả", loigiai: "Làm điều tốt sẽ nhận lại điều tốt.", loai: "Tiểu cát"},
        {ten: "Kiên Tâm Thành Tựu", loigiai: "Không bỏ cuộc sẽ tiến gần thành công.", loai: "Tiểu cát"},
        {ten: "Tĩnh Thủy Lưu Thâm", loigiai: "Bình tĩnh suy nghĩ trước khi hành động.", loai: "Bình quẻ"},
        {ten: "Tri Túc Thường Lạc", loigiai: "Biết đủ sẽ cảm thấy hạnh phúc.", loai: "Bình quẻ"},
        {ten: "Hữu Xạ Tự Nhiên Hương", loigiai: "Hãy để hành động chứng minh năng lực.", loai: "Bình quẻ"},
        {ten: "Thiểu Dục Tri Túc", loigiai: "Đừng quá tham vọng, hãy trân trọng hiện tại.", loai: "Bình quẻ"},
        {ten: "Thủ Đắc Vân Khai", loigiai: "Kiên nhẫn chờ thời cơ thích hợp.", loai: "Bình quẻ"},
        {ten: "Tân Xuân Tái Khởi", loigiai: "Một khởi đầu mới luôn có cơ hội mới.", loai: "Bình quẻ"}
    ];
    que = cacque[so];
    alert(que.loai + "\n" + que.ten + "\n" + que.loigiai);
    location.href = "doanxo.html";
}
function gui() {
    let sodoan = document.getElementById("doanxo").value;
    if (Number(sodoan) == so) {
        alert("Đúng rồi");
        location.href= "ketluan.html";
    }
    else if (Number(sodoan) > so) {
        alert("Nhỏ hơn");
    }
    else {
        alert("Lớn hơn");
    }
}