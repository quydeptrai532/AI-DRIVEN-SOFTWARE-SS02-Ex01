# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `2287d3a` | Auto | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm thân hàm `filterByStatus` ở `src/filters.js`; 3 test phần A và 4 test cũ qua; thử `node -e` với `' Done '`, `done: 'false'`, `done: 1`, `null` đều đúng và trả mảng mới |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

```text
Chỉ sửa tệp src/filters.js (không sửa tệp nào khác, không chạy git commit). Viết hàm filterByStatus(tasks, status) theo đúng các quy tắc:
- Một việc đã xong khi và chỉ khi done === true; mọi giá trị khác (false, undefined, 'false', 1) là chưa xong.
- Không sửa mảng tasks hay phần tử bên trong; luôn trả về một mảng mới giữ đúng thứ tự ban đầu.
- Nếu status là chuỗi, bỏ khoảng trắng hai đầu và không phân biệt hoa thường (' Done ' như 'done').
- 'done' trả việc đã xong; 'active' trả việc chưa xong; 'all' hoặc bất kỳ giá trị nào khác (kể cả undefined, null, số) trả toàn bộ việc trong mảng mới và không báo lỗi.
- Giữ nguyên hai hàm todayLocal, overdue và module.exports hiện có.
```
