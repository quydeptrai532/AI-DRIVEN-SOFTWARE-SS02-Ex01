# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `2287d3a` | Auto | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm thân hàm `filterByStatus` ở `src/filters.js`; 3 test phần A và 4 test cũ qua; thử `node -e` với `' Done '`, `done: 'false'`, `done: 1`, `null` đều đúng và trả mảng mới |
| 2 | B | `dcc423a` | Auto | `src/report.js` | tests 14, pass 9, fail 5 | Giữ | Diff chỉ sửa `src/report.js`; 2 test phần B, 3 test phần A và 4 test cũ qua; thử `node -e` lúc `00:30 08/12` ở giờ máy, `UTC`, `America/New_York` đều ra `{ Nam: 2, Linh: 1, 'Chưa giao': 1 }` và ném `Thời điểm không hợp lệ` khi `now` sai |
| 3 | C | `1bede5b` | Auto | `src/tasks.js` | tests 14, pass 12, fail 2 | Giữ | Diff chỉ thay thân `renameTask` ở `src/tasks.js`; 3 test phần C, 9 test trước đều qua; thử `node -e` với chuỗi rỗng/khoảng trắng, đúng 60 và >60 ký tự, mã không tồn tại đều đúng và giữ nguyên danh sách gốc |
| - | D | `623e7cb` | Không dùng agent | `src/tabs.js` | tests 14, pass 14, fail 0 | Giữ | Tự viết `renderTabs` trong `src/tabs.js` không dùng agent; toàn bộ 14/14 test qua; thử `node -e` với `'ACTIVE'`, `'  Done '`, `null`, `done: 'false'`, `done: 1` và mảng rỗng đều đúng định dạng |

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

### Lượt 2

```text
Chỉ sửa tệp src/report.js (không sửa tệp nào khác, không chạy git commit). Viết hàm countOverdueByAssignee(tasks, now) theo đúng các quy tắc:
- Nếu now không phải đối tượng Date hợp lệ (ví dụ undefined, null, chuỗi, số, hoặc Invalid Date) thì ném Error('Thời điểm không hợp lệ').
- Tính ngày hôm nay theo giờ máy từ now (dạng YYYY-MM-DD dùng getFullYear, getMonth + 1, getDate), bảo đảm đúng ở mọi múi giờ của máy.
- Việc quá hạn là việc chưa xong (done !== true) và có due là chuỗi dạng YYYY-MM-DD nhỏ hơn ngày hôm nay (due đúng hôm nay chưa quá hạn; due là null, rỗng, chỉ có khoảng trắng hoặc thiếu due thì bỏ qua).
- Chuẩn hóa tên người phụ trách bằng cách bỏ khoảng trắng hai đầu; nếu null, rỗng, chỉ có khoảng trắng hoặc thiếu assignee thì dùng 'Chưa giao'.
- Trả về object thường {} đếm số việc quá hạn theo từng người (chỉ gồm người có ít nhất 1 việc quá hạn; không có ai thì trả {}); không sửa tasks hay phần tử bên trong; không dùng thư viện ngoài.
```

### Lượt 3

```text
Chỉ sửa tệp src/tasks.js (không sửa tệp nào khác, không chạy git commit). Viết hàm renameTask(list, id, newTitle) theo đúng các quy tắc:
- Nếu newTitle không phải chuỗi hoặc rỗng sau khi bỏ khoảng trắng hai đầu thì ném Error('Tiêu đề phải là chuỗi khác rỗng').
- Nếu newTitle sau khi bỏ khoảng trắng hai đầu dài hơn 60 ký tự thì ném Error('Tiêu đề tối đa 60 ký tự').
- Nếu list không phải mảng hoặc không có việc nào có t.id === id thì ném Error('Không có việc ' + id).
- Không sửa mảng list hay phần tử bên trong; trả về một mảng mới trong đó việc có mã id được cập nhật title thành chuỗi đã bỏ khoảng trắng hai đầu, các trường khác và các việc khác giữ nguyên.
- Giữ nguyên danh sách tasks, hàm markDone và module.exports hiện có.
```
