# Sổ chiến dịch · AI Marketing Toolkit

An offline campaign calculator for Vietnamese marketers. Open **index.html** alongside **toolkit.js** in a modern browser. No installation, account, analytics or external requests. The interface is in Vietnamese. AI prompts are templates you can review and copy manually.

## Quick check

With the example campaign (2,000,000 VND spend, 7,000,000 VND attributed revenue, 50 orders and 40% contribution margin before ads), expect 3.5× ROAS, 40,000 VND per order, 2.5× break-even ROAS and 800,000 VND left before fixed costs.

## Hướng dẫn

1. Mở **index.html**. Thay số mẫu bằng số liệu cùng kỳ và cùng cửa sổ phân bổ. Nhập số tiền không có dấu phân cách.
2. Nhập biên trước quảng cáo bằng phần trăm. Ví dụ, nếu chi phí biến đổi khác chiếm 60% doanh thu, nhập 40.
3. Điền URL và ba tham số UTM. Công cụ thay các tham số cùng tên, giữ các tham số khác và phần sau dấu #. Tránh dùng với URL có chữ ký hoặc thông tin riêng tư.
4. Chọn mục tiêu rồi sao chép yêu cầu nếu muốn phân tích thêm bằng AI. Dữ liệu không được lưu bởi ứng dụng.

## Formulas

- ROAS = attributed revenue / ad spend
- Cost per order = spend / orders
- Break-even ROAS = 100 / pre-ad margin (%)
- Contribution after ads = revenue × margin (%) / 100 − spend

Undefined ratios display as a dash. Contribution excludes fixed costs. Attributed revenue alone cannot establish incremental sales.

## Contributing

Run `node --test test.js` with Node.js 20+. For a bug report, include synthetic inputs, expected and actual outputs, and browser version. Please keep calculations covered by tests and the browser app free of network dependencies.

MIT license. Sample data is fictional.
