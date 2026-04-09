/**
 * @name CheckMXT_Fake_Admin
 * @description Biến tài khoản thường thành Admin Full 999999
 */

let body = $response.body;

try {
    let obj = JSON.parse(body);

    // Ép trạng thái phản hồi luôn là OK
    obj.ok = true;

    // Sửa trạng thái Job
    if (obj.job) {
        obj.job.status = "completed";
    }

    // Ghi đè toàn bộ thông số còn lại thành 999.999
    obj.remaining = {
        "check_info": 999999,
        "spam_login": 999999,
        "link_mxt": 999999,
        "attach_link": 999999,
        "remove_link": 999999,
        "remove_mail": 999999,
        "attach_mail": 999999,
        "block_mxt": 999999,
        "get_otp": 999999,
        "ban_account": 999999,
        "verify_identity": 999999
    };

    body = JSON.stringify(obj);
} catch (e) {
    console.log("Lỗi Script CheckMXT: " + e);
}

$done({ body });
