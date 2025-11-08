function checkName(event) {
    event.preventDefault(); // يمنع الصفحة من إعادة التحميل

    const element = document.getElementById('name').value.trim(); // يأخذ القيمة الفعلية
    const Namelist = [
        "Yassen Elsrage",
        "Marwan Amr Elfrnawany",
        "Yassen Elfakhrany",
        "Saif Elboshnaki",
        "Ali aswey",
        "Shrif samy",
        "Moaaz Elshabory",
        "Moaaz Ibrahim",
        "Yassen Nasser Atwan",
        "Eyad",
        "Ahmed El gohary",
        "Marwan Mousa",
        "Mostafa Alaa Eldeen",
        "Omar Elshmawi"
    ];

    if (Namelist.includes(element)) {
        alert("Welcome! You are on the guest list: " + element);
    } else {
        alert("Sorry, your name is not on the guest list.");
    }
}
