let answer = Math.floor(Math.random() * 10) + 1;
console.log(answer);
function hello() {
    alert("Xin chào! Chào mừng đến website!");
}

function guess() {
    let number = Number(document.getElementById("number").value);
    let result = document.getElementById("result");

    if (document.getElementById("number").value === "") {
        result.innerHTML = "Bạn chưa nhập số!";
    }
    else if (number < 1 || number > 10) {
        result.innerHTML = "Nhập số từ 1 đến 10!";
    }
    else if (number === answer) {
        result.innerHTML = "🎉 Chính xác! Bạn đã thắng!";
        answer = Math.floor(Math.random() * 10) + 1;
    }
    else if (number > answer) {
        result.innerHTML = "Số bạn đoán lớn quá! Thử lại nhé!";
    }
    else {
        result.innerHTML = "Số bạn đoán nhỏ quá! Thử lại nhé!";
    }
}
