// ١. جوڵەی تایبەت بۆ بەخێرهاتنی دوگمەکان کاتێک لاپەڕەکە دەکرێتەوە
document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll('.glass-btn');
    buttons.forEach((btn, index) => {
        btn.style.opacity = '0';
        btn.style.transform = 'translateY(20px)';
        setTimeout(() => {
            btn.style.transition = 'all 0.5s ease';
            btn.style.opacity = '1';
            btn.style.transform = 'translateY(0)';
        }, index * 150);
    });
});

// ٢. کۆدی ناردنی پەیام بۆ تێلیگرام بە شێوەیەکی پرۆفیشناڵ
async function sendToTelegram() {
    const msgInput = document.getElementById("suggestion-msg");
    const message = msgInput.value.trim();
    
    if (message === "") {
        alert("تکایە پەیامەکەت بنووسە!");
        return;
    }

    // لێرەدا تۆکنی بۆتەکەت و ئایدی چاتەکەت دابنێ
    const botToken = "8668154250:AAFAFzZa2d86DXx__JF__LKgA_p3NO84ezI"; 
    const chatId = "8094239190";
    const url = `https://api.telegram.org/bot${botToken}/sendMessage`;

    try {
        const response = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                chat_id: chatId,
                text: `📩 پەیامی نوێ لە لاپەڕەی ᴀʙᴅᴜʟʙᴀsᴛ:\n\n${message}`
            })
        });

        if (response.ok) {
            alert("پەیامەکەت بە سەرکەوتوویی گەیشت!");
            msgInput.value = ""; // بۆکسەکە پاک بکەرەوە
        } else {
            alert("هەڵەیەک ڕوویدا، تکایە دووبارە هەوڵ بدەرەوە.");
        }
    } catch (error) {
        alert("تۆڕی ئینتەرنێت کێشەی هەیە.");
    }
}