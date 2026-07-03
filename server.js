const http = require('http');

let danhSachGiaoDich = [];

const server = http.createServer((req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    if (req.url === '/api/don-hang' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => { body += chunk.toString(); });
        req.on('end', () => {
            const data = JSON.parse(body);
            danhSachGiaoDich.push(data);

            // KIỂM TRA BA HÀNH ĐỘNG: NẠP, RÚT, HOẶC MUA HÀNG
            if (data.type === "NẠP TIỀN VÀO TÀI KHOẢN") {
                console.log("\n💰 💰 💰 [MÁY CHỦ SJC] CÓ LỆNH NẠP TIỀN! 💰 💰 💰");
                console.log(`🏧 Ngân hàng chuyển: ${data.bank}`);
                console.log(`💳 Số tài khoản:     ${data.account}`);
                console.log(`💵 Số tiền nạp:      +${data.amount.toLocaleString('vi-VN')} VNĐ`);
                console.log("========================================================\n");
            } 
            else if (data.type === "RÚT TIỀN VỀ NGÂN HÀNG") {
                console.log("\n🛑 🛑 🛑 [MÁY CHỦ SJC] CÓ LỆNH RÚT TIỀN MỚI! 🛑 🛑 🛑");
                console.log(`🏧 Ngân hàng nhận: ${data.bank}`);
                console.log(`💳 Số tài khoản:   ${data.account}`);
                console.log(`👤 Chủ tài khoản:  ${data.name}`);
                console.log(`🔻 Số tiền rút:    -${data.amount.toLocaleString('vi-VN')} VNĐ`);
                console.log("========================================================\n");
            } 
            else {
                console.log("\n💍 💍 💍 [MÁY CHỦ SJC] CÓ ĐƠN MUA HÀNG MỚI! 💍 💍 💍");
                console.log(`👤 Khách nhận: ${data.customer.name}`);
                console.log(`📞 Điện thoại: ${data.customer.phone}`);
                console.log(`📍 Địa chỉ:   ${data.customer.address}`);
                console.log(`💍 Món hàng:  ${data.itemBought}`);
                console.log(`💵 Tổng tiền:  ${data.amountPaid.toLocaleString('vi-VN')} VNĐ`);
                console.log("========================================================\n");
            }

            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ success: true, message: "Máy chủ SJC đã xử lý dữ liệu thành công!" }));
        });
    } else {
        res.writeHead(404);
        res.end();
    }
});

server.listen(3000, () => {
    console.log("📡 Máy chủ Tiệm Vàng đang hoạt động ở cổng 3000...");
    console.log("Sẵn sàng nhận tín hiệu Nạp tiền, Rút tiền và Mua hàng...\n");
});