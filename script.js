const BOT_TOKEN = '8288447169:AAFYgh9R3N9SxNrMo81at_ENBXaKtQ0gOtI'; 
const CHAT_ID = '739482426';


const form = document.querySelector('.application-form');

if (form) {
    form.addEventListener('submit', function (e) {
        e.preventDefault(); 

       
        const inputs = form.querySelectorAll('input');
        const textarea = form.querySelector('textarea');

     
        const name = inputs[0] ? inputs[0].value : 'Kiritilmagan';
        const phone = inputs[1] ? inputs[1].value : 'Kiritilmagan';
        const message = textarea ? textarea.value : 'Kiritilmagan';

       
        const text = `🔔 <b>Yangi ariza keldi!</b>\n\n` +
                     `👤 <b>Ismi:</b> ${name}\n` +
                     `📞 <b>Telefon:</b> ${phone}\n` +
                     `💬 <b>Xabar:</b> ${message}`;

       
        const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

       
        fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                chat_id: CHAT_ID,
                text: text,
                parse_mode: 'HTML'
            })
        })
        .then(response => {
            if (response.ok) {
                alert('Arizangiz muvaffaqiyatli yuborildi!');
                form.reset(); 
            } else {
                alert('Xatolik! Bot tokeni yoki Chat ID noto\'g\'ri kiritilgan bo\'lishi mumkin.');
            }
        })
        .catch(error => {
            console.error('Xatolik yuz berdi:', error);
            alert('Internet aloqasini tekshiring yoki brauzer konsolini ko\'ring.');
        });
    });
} else {
    console.error("Xatolik: '.application-form' klassiga ega forma topilmadi!");
}