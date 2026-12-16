let answer;
let count = 0;

function resetGame() {
    answer = Math.floor(Math.random() * 101);
    count = 0;

    document.getElementById("count").innerHTML = count;
    document.getElementById("result").innerHTML = "";
    document.getElementById("number").value = "";

    console.log("Số bí mật:", answer);
}

function guess() {
    let number = document.getElementById("number").value;
    let result = document.getElementById("result");

    if (number === "") {
        result.innerHTML = "Bạn chưa nhập số!";
        return;
    }

    number = Number(number);

    if (!Number.isInteger(number) || number < 0 || number > 100) {
        result.innerHTML = "Nhập số nguyên từ 0 đến 100!";
        return;
    }

    if (number === answer) {
        result.innerHTML = "🎉 Chính xác! Bạn thắng!";
        resetGame();
        result.innerHTML = "🎉 Bạn thắng! Lượt mới bắt đầu!";
        return;
    }

    count++;
    document.getElementById("count").innerHTML = count;

    if (number > answer) {
        result.innerHTML = "Số bạn đoán quá lớn!";
    } else {
        result.innerHTML = "Số bạn đoán quá nhỏ!";
    }

    if (count > 5) {
        resetGame();
        result.innerHTML = "😢 Bạn đã hết lượt! Game đã reset!";
    }
}

resetGame();
