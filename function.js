// ===== DỮ LIỆU MẪU =====
const dssv = [
  { name: "Lưu Minh Trí", money: 500 },
  { name: "Cốp",          money: 123 },
  { name: "David",        money: 456 },
  { name: "Nguyễn Văn A", money: 210 },
  { name: "Trần Thị B",   money: 90  },
  { name: "Lê Văn C",     money: 271 }
];

// ===== BƯỚC A: ĐỌC VÀ KIỂM TRA THAM SỐ =====
const query   = (msg.req && msg.req.query) ? msg.req.query : {};
const sort    = String(query.sort || "desc").toLowerCase();
const min     = (query.min === undefined || query.min === "") ? 0 : Number(query.min);
const keyword = String(query.q || "").toLowerCase().trim();

if (!["asc", "desc"].includes(sort) || Number.isNaN(min)) {
  msg.statusCode = 400;
  msg.payload = {
    ok: 0,
    msg: "Tham số không hợp lệ: sort=asc|desc, min=số",
    dssv: []
  };
  return msg;
}

// ===== BƯỚC B: LỌC =====
let ds = dssv.filter(sv =>
  sv.money >= min && sv.name.toLowerCase().includes(keyword)
);

// ===== BƯỚC C: SẮP XẾP =====
ds.sort((a, b) => sort === "asc" ? a.money - b.money : b.money - a.money);

// ===== BƯỚC D: GÁN THỨ HẠNG =====
ds = ds.map((sv, i) => ({ hang: i + 1, name: sv.name, money: sv.money }));

// ===== BƯỚC E: THỐNG KÊ =====
const tong = ds.reduce((s, sv) => s + sv.money, 0);
const trungbinh = ds.length ? Math.round((tong / ds.length) * 100) / 100 : 0;

// ===== BƯỚC F: ĐÓNG GÓI KẾT QUẢ =====
msg.statusCode = 200;
msg.payload = {
  ok: 1,
  msg: "thành công",
  tong: tong,
  trungbinh: trungbinh,
  dssv: ds
};
return msg;