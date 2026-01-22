let currentType = "";

function chooseSST() {
    currentType = "SST";
    hideIntro();

    document.getElementById("subButtons").style.display = "block";
    document.getElementById("fullPeriodBtn").style.display = "inline-block";
    document.getElementById("shortPeriodBtn").style.display = "inline-block";
    document.getElementById("extraBtn").style.display = "inline-block";
}

function chooseSSH() {
    currentType = "SSH";
    hideIntro();

    document.getElementById("subButtons").style.display = "block";
    document.getElementById("fullPeriodBtn").style.display = "inline-block";
    document.getElementById("shortPeriodBtn").style.display = "inline-block";
    document.getElementById("extraBtn").style.display = "none";
}

function hideIntro() {
    document.getElementById("introContent").style.display = "none";
    document.getElementById("mainButtons").style.display = "none";
    document.getElementById("backButton").style.display = "block";
}

function showFullPeriod() {
    if (currentType === "SST") {
        document.getElementById("dataImage").src = "sst1.png";
        document.getElementById("imageText").innerText =
            "يوضح الشكل متوسط درجة حرارة سطح البحر لعام 2024، مع الفرق بين القياسات والنماذج.";
    } else if (currentType === "SSH") {
        document.getElementById("dataImage").src = "ssh1.png";
        document.getElementById("imageText").innerText =
            "يوضح الشكل متوسط منسوب سطح البحر لعام 2024، مع مقارنة القيم بين القياسات والنماذج العددية.";
    }
}

function showShortPeriod() {
    if (currentType === "SST") {
        document.getElementById("dataImage").src = "sst2.png";
        document.getElementById("imageText").innerText =
            "يوضح الشكل درجة حرارة سطح البحر خلال فترة زمنية قصيرة، ومدى الاختلاف بين القياسات والنماذج.";
    } else if (currentType === "SSH") {
        document.getElementById("dataImage").src = "ssh2.png";
        document.getElementById("imageText").innerText =
            "يوضح الشكل تغير منسوب سطح البحر خلال فترة زمنية قصيرة.";
    }
}

function showExtra() {
    document.getElementById("dataImage").src = "thetao.png";
    document.getElementById("imageText").innerText =
        "توضح الخريطة التوزيع المكاني لدرجة حرارة سطح البحر في البحر الأحمر لعام 2024 باستخدام القياسات الستلايت والنماذج العددية.";
}

function goBack() {
    currentType = "";
    document.getElementById("mainButtons").style.display = "block";
    document.getElementById("introContent").style.display = "block";
    document.getElementById("subButtons").style.display = "none";
    document.getElementById("backButton").style.display = "none";
    document.getElementById("dataImage").src = "";
    document.getElementById("imageText").innerText = "";
}
