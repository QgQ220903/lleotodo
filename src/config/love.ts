// ======== Những điều riêng của hai đứa: sửa ở đây ========
export const LOVE = {
  name: 'LLeo',
  me: 'Quinn',
  met: [2026, 7, 9] as const,   // ngày biết nhau 09/07/2026 (năm, tháng, ngày)
  love: [2026, 8, 22] as const, // ngày yêu nhau 22/08/2026
  birthday: null as null | readonly [number, number], // điền [tháng, ngày], ví dụ [3, 15] cho 15/03
  msg: 'Em iu cố lên, anh luôn ủng hộ em.',
  keyword: 'Quinn', // gõ vào ô thêm việc để mở thư
  // Lời nhắn nhỏ hiện lên khi em tick xong việc "từ anh iu" (mỗi phiên bản một câu)
  loveDone: { cute: 'anh iu em nhiều nhiều nhiều ♡', cool: 'Tín hiệu đã nhận ♡', whimsy: 'anh iu gửi em một ngôi sao nhỏ ✦' },
  late: 'Khuya rồi, nghỉ thôi em iu. Mai làm tiếp nha.',
  tasks: [
    'Uống nước đi em ghệ eo thonnnnn',
    'Dậy đi lại đi babe, hoặc nhắn tin cho anh ikkk',
    'Ăn trưa hoiiiii',
    'Anh nhớ em rồi, nhắn cho anh ikkkk',
    'Iu em nhiều nhiều nhiều ',
    'Em iu dậy làm hoiiii',
    'Nhất quyết không mất chuỗi',
    'Nhắn cho anh bảo iu anh ikkkkk, làm mau'
  ],
};