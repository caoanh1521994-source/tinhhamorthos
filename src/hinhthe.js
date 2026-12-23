// Hình minh hoạ cho thẻ tri thức: HINHTHE.html(id). Xanh = "Khi thấy" (đã biết), vàng = "Rút ra".
// Mỗi hình: P điểm (y hướng lên); e cạnh; c đường tròn; a góc; r góc vuông; t vạch bằng nhau; p dấu song song; x chữ; L hướng nhãn; cap chú thích.
// Tiền tố nét: '+' xanh, '*' vàng, '~' nét đứt vàng, không có = nét thường.
window.HINHTHE = (function () {
  const ph = (d, r = 1, o = [0, 0]) => [o[0] + r * Math.cos(d * Math.PI / 180), o[1] + r * Math.sin(d * Math.PI / 180)];
  const mid = (A, B, k = .5) => [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k];
  const foot = (M, A, B) => { const u = [B[0] - A[0], B[1] - A[1]], k = ((M[0] - A[0]) * u[0] + (M[1] - A[1]) * u[1]) / (u[0] ** 2 + u[1] ** 2); return mid(A, B, k); };
  const meet = (A, B, C, D) => { const d = (A[0] - B[0]) * (C[1] - D[1]) - (A[1] - B[1]) * (C[0] - D[0]), k = ((A[0] - C[0]) * (C[1] - D[1]) - (A[1] - C[1]) * (C[0] - D[0])) / d; return mid(A, B, k); };
  const O = [0, 0], F = {};
  const tron = P => Object.assign({ O }, P);

  { const A = ph(215), B = ph(325), M = ph(110), N = ph(60);
    F.G1 = [{ P: { A, B, M, N }, c: [[O, 1]], e: ['MA', 'MB', 'NA', 'NB'], arc: [[215, 325, '+']], a: [['AMB', '*'], ['ANB', '*']], cap: 'Cùng chắn cung AB: ∠AMB = ∠ANB' },
      { P: tron({ A, B, M: ph(95) }), c: [[O, 1]], e: ['MA', 'MB', '+OA', '+OB'], arc: [[215, 325, '+']], a: [['AOB', '+'], ['AMB', '*']], L: { O: [0, 1] }, cap: '∠AMB = ½∠AOB' }]; }
  F.G2 = [{ P: tron({ A: ph(180), B: ph(0), M: ph(62) }), c: [[O, 1]], e: ['+AB', 'MA', 'MB'], r: ['*AMB'], L: { O: [0, -1] }, cap: 'AB là đường kính ⇒ ∠AMB = 90°' }];
  { const B = [0, 0], C = [3.4, 0], A = [1, Math.sqrt(2.4)], H = [1, 0];
    F.G4 = [{ P: { A, B, C, H }, e: ['AB', 'AC', 'BC', 'AH'], r: ['+BAC', '+AHC'], a: [['BAH', '*'], ['ACB', '*']], cap: '∠BAH và ∠C cùng phụ với ∠B ⇒ ∠BAH = ∠C' },
      { P: { A: [-1.3, .55], B: [1.3, -.55], C: [-1.1, -.8], D: [1.1, .8], O }, e: ['AB', 'CD'], a: [['AOC', '*'], ['BOD', '*'], ['AOD', '+', 1, .8]], L: { O: [0, -1] }, cap: 'Cùng bù với ∠AOD ⇒ ∠AOC = ∠BOD' }];
    F.V1 = [{ P: { A, B, C, H }, e: ['AB', 'AC', 'BC', '+AH'], r: ['+BAC', '+AHC'], cap: 'AB² = BH.BC · AH² = HB.HC · AH.BC = AB.AC' }]; }
  { const g = (ang, cap) => ({ P: { a: [2.9, 1.5], b: [2.9, 0], A: [1.65, 1.5], B: [1, 0], m: [0, 1.5], n: [0, 0], u: [2.04, 2.4], v: [.65, -.8] }, hide: 'abmnuv', nolab: 'mnuv', e: ['+ma', '+nb', 'uv'], pl: ['ma', 'nb'], plk: .85, a: ang, L: { a: [1, 0], b: [1, 0], A: [-.7, .7], B: [.8, -.7] }, cap });
    F.G5 = [g([['mAB', '*'], ['bBA', '*']], 'a // b ⇒ hai góc so le trong bằng nhau'), g([['aAu', '*'], ['bBA', '*']], 'a // b ⇒ hai góc đồng vị bằng nhau')]; }
  { const P = { A: [0, 2], B: [-1.1, 0], C: [1.1, 0], H: [0, 0] };
    F.G6 = [{ P, e: ['+AB', '+AC', 'BC', '*AH'], t: [['AB', 1], ['AC', 1], ['BH', 2], ['HC', 2]], a: [['ABC', '*'], ['ACB', '*']], r: ['*AHC'], cap: 'AB = AC ⇒ ∠B = ∠C; AH vừa là đường cao vừa là trung tuyến, phân giác' }]; }
  F.G7 = [{ P: { A: [1, 1.7], B: [0, 0], C: [2.9, 0] }, e: ['AB', 'BC', 'CA'], a: [['BAC', '*'], ['ABC', '*'], ['ACB', '*']], cap: '∠A + ∠B + ∠C = 180°' },
    { P: { A: [0, 0], B: [0, 1.6], C: [2.6, 0] }, e: ['AB', 'BC', 'CA'], r: ['+BAC'], a: [['ABC', '*'], ['ACB', '*']], cap: '∠A = 90° ⇒ ∠B + ∠C = 90°' }];
  { const M = ph(30, 2.5), x = [3, 0], y = ph(60, 3), z = ph(30, 3.2);
    F.G8 = [{ P: { O, M, x, y, z, H: foot(M, O, x), K: foot(M, O, y) }, hide: 'xyz', e: ['Ox', 'Oy', '+Oz', '*MH', '*MK'], r: ['MHO', 'MKO'], t: [['MH', 1], ['MK', 1]], a: [['xOz', '+', 1, 1.5], ['zOy', '+', 1, 1.7]], L: { M: [.3, 1], H: [0, -1], K: [-.8, .6], O: [-1, -.3] }, cap: 'Oz là phân giác, M ∈ Oz ⇒ MH = MK' }]; }
  { const A = [0, 0], B = [0, 1.7], C = [2.6, 0], M = mid(B, C);
    F.V2 = [{ P: { A, B, C, M }, e: ['AB', 'AC', 'BC', '*AM'], r: ['+BAC'], t: [['MB', 1], ['MC', 1], ['MA', 1]], L: { M: [.6, 1] }, cap: 'AM = ½BC = MB = MC' }];
    F.V3 = [{ P: { A, B, C }, e: ['*AB', '+AC', 'BC'], r: ['BAC'], a: [['ACB', '*']], x: [[-.32, .85, 'đối'], [1.3, -.24, 'kề'], [1.62, 1.1, 'huyền'], [1.72, .2, 'α']], cap: 'sin α = đối/huyền, cos α = kề/huyền, tan α = đối/kề' }];
    F.V4 = [{ P: { A, B, C }, e: ['+AB', '+AC', '*BC'], r: ['+BAC'], x: [[-.22, .85, 'c'], [1.3, -.24, 'b'], [1.45, 1.05, 'a']], cap: 'a² = b² + c²' }]; }
  { const A = [0, 1.5], B = [2.5, 1.5], C = [2.5, 0], D = [0, 0], I = [1.25, .75];
    F.V5 = [{ P: { A, B, C, D, I }, e: ['AB', 'BC', 'CD', 'DA', '*AC', '*BD'], r: ['+BAD', '+ABC', '+ADC'], t: [['IA', 1], ['IB', 1], ['IC', 1], ['ID', 1]], L: { I: [0, 1] }, cap: 'Ba góc vuông ⇒ hình chữ nhật: AC = BD, IA = IB = IC = ID' }]; }
  F.N1 = [{ P: { A: ph(180), B: ph(0), M: ph(125), N: ph(50), O }, c: [[O, 1, '~']], e: ['+AB', 'MA', 'MB', 'NA', 'NB'], r: ['+AMB', '+ANB'], L: { O: [0, -1] }, cap: 'A, B, M, N cùng thuộc đường tròn đường kính AB' }];
  { const A = ph(118), B = ph(205), C = ph(330), D = ph(45), o = (k, r) => ({ A, B, C, D });
    const q = ['AB', 'BC', 'CD', 'DA'];
    F.N2 = [{ P: { A, B, C, D }, c: [[O, 1, '~']], e: q, a: [['DAB', '+'], ['BCD', '+', 2]], cap: 'Tổng hai góc đối bằng 180° ⇒ nội tiếp (đọc thêm)' },
      { P: { A, B, C, D }, c: [[O, 1, '~']], e: [...q, 'AC', 'BD'], a: [['BAC', '+'], ['BDC', '+']], cap: 'A, D cùng nhìn BC dưới góc bằng nhau ⇒ nội tiếp (đọc thêm)' }];
    F.N3 = [{ P: { A, B, C, D }, c: [[O, 1, '+']], e: q, a: [['DAB', '*'], ['BCD', '*', 2]], cap: '∠A + ∠C = 180°' },
      { P: { A, B, C, D, x: mid(B, C, 1.45) }, hide: 'x', c: [[O, 1, '+']], e: [...q, 'Cx'], a: [['DAB', '*'], ['DCx', '*']], cap: 'Góc ngoài tại C bằng ∠A: ∠DCx = ∠DAB' },
      { P: { A, B, C, D }, c: [[O, 1, '+']], e: [...q, 'AC', 'BD'], a: [['BAC', '*'], ['BDC', '*']], cap: 'Cùng nhìn cạnh BC: ∠BAC = ∠BDC' }]; }
  { const A = ph(215), B = ph(325), I = mid(A, B);
    F.N4 = [{ P: { O, A, B, I, C: ph(90), D: ph(270) }, c: [[O, 1]], e: ['AB', '+CD'], r: ['*OIB'], t: [['IA', 1], ['IB', 1]], L: { O: [1, 0], I: [-.8, .8] }, cap: 'CD là đường kính: CD ⊥ AB ⇔ I là trung điểm của AB' },
      { P: { O, "O'": [1.35, 0], A: [.85, Math.sqrt(1 - .7225)], B: [.85, -Math.sqrt(1 - .7225)] }, c: [[O, 1], [[1.35, 0], Math.hypot(.5, Math.sqrt(1 - .7225))]], e: ['+AB', [`O`, "O'", '*']], rp: [[[.85, 0], 0]], L: { O: [-1, 0], "O'": [1, 0], A: [0, 1], B: [0, -1] }, cap: "Dây chung AB ⊥ đường nối tâm OO'" }]; }
  F.N5 = [{ P: { A: [-1, 0], B: [1, 0], M: [0, 1.4], N: [0, -.8], I: O }, e: ['AB', '+MA', '+MB', '+NA', '+NB', '*MN'], t: [['MA', 1], ['MB', 1], ['NA', 2], ['NB', 2]], r: ['*MIB'], L: { M: [0, 1], N: [0, -1], A: [-1, 0], B: [1, 0] }, nolab: 'I', cap: 'MA = MB, NA = NB ⇒ MN là đường trung trực của AB' }];
  F.T1 = [{ P: { O, A: ph(270), x: [-1.5, -1], d: [1.6, -1] }, hide: 'xd', nolab: 'x', c: [[O, 1]], e: ['+xd', '*OA'], r: ['*OAd'], L: { O: [0, 1], A: [0, -1], d: [0, 1] }, cap: 'd là tiếp tuyến tại A ⇒ d ⊥ OA' }];
  { const A = [2.3, 0], k = Math.acos(1 / 2.3) * 180 / Math.PI, B = ph(k), C = ph(-k), H = [1 / 2.3, 0];
    F.T2 = [{ P: { O, A, B, C, H }, c: [[O, 1]], e: ['+AB', '+AC', 'OB', 'OC', 'BC', '*OA'], r: ['+OBA', '+OCA', '*BHA'], t: [['AB', 1], ['AC', 1]], a: [['BAO', '*', 1, 1.6], ['OAC', '*', 1, 1.6]], L: { H: [-.8, -.8] }, cap: 'AB = AC; AO là phân giác của ∠BAC và là trung trực của BC' }]; }
  F.T3 = [{ P: { O, A: ph(180), B: ph(0), x: [-1, 1.5], u: [-1, -1.2], y: [1, 1.5], v: [1, -1.2] }, hide: 'xyuv', nolab: 'uv', c: [[O, 1]], e: ['+AB', '*xu', '*yv'], pl: ['ux', 'vy'], r: ['BAx', 'ABy'], L: { O: [0, -1], A: [-1, 0], B: [1, 0], x: [-1, 0], y: [1, 0] }, cap: 'AB là đường kính ⇒ hai tiếp tuyến Ax // By' }];
  { const T = (k, dx) => ({ a: [dx + .7 * k, 1.5 * k], b: [dx, 0], c: [dx + 2 * k, 0] }), t1 = T(1, 0), t2 = T(.65, 2.9), t3 = T(1, 2.9);
    const P = q => ({ A: t1.a, B: t1.b, C: t1.c, "A'": q.a, "B'": q.b, "C'": q.c }), E = ['AB', 'BC', 'CA', ["A'", "B'"], ["B'", "C'"], ["C'", "A'"]];
    F.S1 = [{ P: P(t2), e: E, a: [['ABC', '+'], [["A'", "B'", "C'"], '+'], ['ACB', '+', 2], [["A'", "C'", "B'"], '+', 2], ['BAC', '*', 3], [["B'", "A'", "C'"], '*', 3]], cap: "∆ABC ∽ ∆A'B'C' ⇒ góc tương ứng bằng nhau, cạnh tương ứng tỉ lệ" }];
    F.S4 = [{ P: P(t3), e: E, t: [['AB', 1], [["A'", "B'"], 1], ['BC', 2], [["B'", "C'"], 2]], a: [['ABC', '+'], [["A'", "B'", "C'"], '+']], cap: "∆ABC = ∆A'B'C' (c.g.c) ⇒ các cạnh, các góc còn lại bằng nhau" }]; }
  { const M = O, A = ph(48, 1.2), B = ph(48, 2.4), C = ph(8, 1.0), D = ph(8, 2.88);
    F.S2 = [{ P: { M, A, B, C, D }, e: ['+MB', '+MD', '*AC', '*BD'], a: [['MAC', '*'], ['MDB', '*'], ['AMC', '+', 2]], L: { M: [-1, -.3], A: [-.6, .8], B: [-.3, 1], C: [.2, -1], D: [.8, -.6] }, cap: 'MA.MB = MC.MD ⇒ MA/MD = MC/MB ⇒ ∆MAC ∽ ∆MDB' }]; }
  { const B = O, A = ph(40, 2.2), C = [2.2 / Math.cos(40 * Math.PI / 180), 0], D = [1.15, 0], Ee = ph(40, 1.15 / Math.cos(40 * Math.PI / 180));
    F.S3 = [{ P: { A, B, C, D, E: Ee }, e: ['BA', 'BC', '+AC', '+DE'], r: ['+BAC', '+EDC'], a: [['ABC', '+']], L: { E: [-.5, 1], A: [0, 1] }, cap: 'Hai tam giác vuông chung góc nhọn B ⇒ ∆BDE ∽ ∆BAC' }]; }
  { const A = [1, 2], B = [0, 0], C = [2.8, 0], k = .55, D = mid(A, B, k), Ee = mid(A, C, k);
    F.P1 = [{ P: { A, B, C, D, E: Ee }, e: ['AB', 'AC', '+BC', '+DE'], pl: ['BC', 'DE'], L: { D: [-1, .3], E: [1, .3] }, cap: 'DE // BC ⇒ AD/AB = AE/AC = DE/BC' },
      { P: { A: [.3, 1.5], B: [1.7, 1.5], C: [2.8, 0], D: [-.2, 0], O: meet([.3, 1.5], [2.8, 0], [1.7, 1.5], [-.2, 0]) }, e: ['+AB', '+DC', 'AC', 'BD'], pl: ['AB', 'DC'], L: { O: [0, -1] }, cap: 'AB // CD ⇒ OA/OC = OB/OD = AB/CD' }];
    const M = mid(A, B), N = mid(A, C);
    F.P2 = [{ P: { A, B, C, M, N }, e: ['AB', 'AC', 'BC', '*MN'], pl: ['MN', 'BC'], t: [['AM', 1], ['MB', 1], ['AN', 2], ['NC', 2]], L: { M: [-1, .3], N: [1, .3] }, cap: 'M, N là trung điểm ⇒ MN // BC, MN = ½BC' },
      { P: { A: [.7, 1.6], B: [1.9, 1.6], C: [3, 0], D: [0, 0], M: [.35, .8], N: [2.45, .8] }, e: ['+AB', '+CD', 'AD', 'BC', '*MN'], pl: ['AB', 'DC', 'MN'], t: [['AM', 1], ['MD', 1], ['BN', 2], ['NC', 2]], L: { M: [-1, .3], N: [1, .3] }, cap: 'Hình thang: MN // AB // CD, MN = ½(AB + CD)' }]; }
  F.P3 = [{ P: { a: [2.8, 1.3], m: [0, 1.3], b: [2.8, 0], n: [0, 0], c: [1.2, 2], k: [1.2, -.6], H: [1.2, 1.3], K: [1.2, 0] }, hide: 'abcmnkHK', nolab: 'mnkHK', e: ['*ma', '*nb', '+ck'], pl: ['Ha', 'Kb'], r: ['+aHc', '+bKH'], L: { a: [1, 0], b: [1, 0], c: [0, 1] }, cap: 'a ⊥ c và b ⊥ c ⇒ a // b' }];
  { const A = [.8, 1.5], B = [3, 1.5], C = [2.2, 0], D = [0, 0];
    F.P4 = [{ P: { A, B, C, D, I: mid(A, C) }, e: ['+AB', 'BC', '+CD', 'DA', '*AC', '*BD'], pl: ['AB', 'DC'], t: [['IA', 1], ['IC', 1], ['IB', 2], ['ID', 2]], L: { I: [0, -1] }, cap: 'AB // CD, AB = CD ⇒ hình bình hành: IA = IC, IB = ID' }]; }
  { const A = [.9, 1.8], B = [0, 0], C = [3.1, 0], b = Math.hypot(.9, 1.8), c = Math.hypot(2.2, 1.8), D = mid(B, C, b / (b + c));
    F.P5 = [{ P: { A, B, C, D }, e: ['AB', 'AC', '*BC', '+AD'], a: [['BAD', '+', 1, 1.3], ['DAC', '+', 1, 1.5]], cap: 'AD là phân giác ⇒ DB/DC = AB/AC' }]; }
  { const A = [1, 2.1], B = [0, 0], C = [2.8, 0], D = [1, 0], Ee = foot(B, A, C), Ff = foot(C, A, B), H = meet(B, Ee, C, Ff);
    F.Q1 = [{ P: { A, B, C, D, E: Ee, F: Ff, H }, e: ['AB', 'BC', 'CA', '+BE', '+CF', '*AD'], r: ['+BEC', '+CFB', '*ADC'], L: { H: [1, 0, 1.2], E: [1, .5], F: [-1, .4], D: [0, -1] }, cap: 'BE, CF là đường cao cắt nhau tại H ⇒ AH ⊥ BC' }]; }
  { const A = ph(110), B = ph(210), C = ph(330), M = mid(B, C);
    F.Q2 = [{ P: { O, A, B, C, M }, c: [[O, 1]], e: ['AB', 'BC', 'CA', '+OA', '+OB', '+OC', '*OM'], t: [['OA', 1], ['OB', 1], ['OC', 1], ['MB', 2], ['MC', 2]], r: ['*OMC'], L: { O: [.9, .5], M: [0, -1] }, cap: 'OA = OB = OC; O nằm trên trung trực của mỗi cạnh' }]; }
  F.K1 = [{ P: { A: [-1.4, 0], B: O, C: [1.4, 0], x: ph(55, 1.4) }, hide: 'x', e: ['*AC', 'Bx'], a: [['xBA', '+'], ['CBx', '+', 2]], L: { A: [0, -1], B: [0, -1], C: [0, -1] }, cap: '∠ABx + ∠xBC = 180° ⇒ A, B, C thẳng hàng' },
    { P: { A: [1.2, 1.7], B: [1.2, .9], C: [1.2, 0], m: [0, 0], d: [2.6, 0] }, hide: 'md', nolab: 'm', e: ['+md', '*AC'], r: ['+BCd'], L: { A: [1, 0], B: [1, 0], C: [0, -1], d: [1, 0] }, cap: 'BA ⊥ d và BC ⊥ d ⇒ A, B, C thẳng hàng' }];
  F.K2 = [{ P: { B: [-1.4, 0], C: [1.4, 0], I: O, M: ph(65, 1.4) }, e: ['BC', 'MB', 'MC', '+IM'], t: [['IB', 1], ['IM', 1], ['IC', 1]], a: [['IBM', '+'], ['BMI', '+'], ['IMC', '+', 2], ['MCI', '+', 2]], L: { I: [0, -1] }, cap: 'Hai tam giác cân: IB = IM, IM = IC ⇒ I là trung điểm BC' },
    { P: { A: [1, 2], B: O, C: [2.8, 0], M: [.5, 1], N: [1.9, 1] }, e: ['AB', 'AC', '+BC', '+MN'], pl: ['MN', 'BC'], t: [['AM', 1], ['MB', 1], ['AN', 2, '*'], ['NC', 2, '*']], L: { M: [-1, .3], N: [1, .3] }, cap: 'M là trung điểm AB, MN // BC ⇒ N là trung điểm AC' }];
  F.K3 = [{ P: { A: [0, 0], B: [0, 1.6], C: [2.6, 0] }, e: ['*AB', 'BC', '*CA'], r: ['*BAC'], a: [['ABC', '+'], ['ACB', '+', 2]], cap: '∠B + ∠C = 90° ⇒ AB ⊥ AC' }, Object.assign({}, F.Q1[0], { cap: 'H là trực tâm ∆ABC ⇒ AH ⊥ BC' })];
  F.K4 = [Object.assign({}, F.G5[0], { e: ['*ma', '*nb', 'uv'], a: [['mAB', '+'], ['bBA', '+']], cap: 'Hai góc so le trong bằng nhau ⇒ a // b' }), Object.assign({}, F.P3[0])];
  F.K5 = [{ P: { S: O, a: ph(160, 1.5), m: ph(-20, 1.5), b: ph(100, 1.5), n: ph(-80, 1.5), c: ph(40, 1.5), k: ph(220, 1.5) }, hide: 'abcmnk', nolab: 'mnk', e: ['+am', '+bn', '~ck'], L: { S: [-.64, .77, 1.5], a: [-1, .2], b: [0, 1], c: [1, .5] }, cap: 'Gọi S là giao điểm của a và b, chứng minh c đi qua S' }];
  F.K6 = [Object.assign({}, F.S2[0], { e: ['*MB', '*MD', 'AC', 'BD'], a: [['MAC', '+'], ['MDB', '+'], ['AMC', '+', 2]], cap: '∆MAC ∽ ∆MDB ⇒ MA.MB = MC.MD' }),
    { P: { A: [0, 1.9], B: [-1.1, 0], C: [1.1, 0] }, e: ['*AB', '*AC', 'BC'], a: [['ABC', '+'], ['ACB', '+']], t: [['AB', 1, '*'], ['AC', 1, '*']], cap: '∠B = ∠C ⇒ AB = AC' }];
  // thẻ bài toán phụ dùng hình trong sách
  const ANH = { B1: [['s.ht', 'S, M, O, N thẳng hàng']], B2: [['s.1a', 'EF // BC, AM là trung tuyến ⇒ IE = IF']], B3: [['s.1b', 'PQ // AB // CD ⇒ OP = OQ']], B4: [['s.1c', 'CA = CE; BC đi qua trung điểm I của MH']], B5: [['L45', 'P = DC ∩ BA ⇒ A là trung điểm của BP']], B6: [['s.nda', 'a) ∆ABM ∽ ∆A′B′M′'], ['s.ndb', 'b) BD = 2BA ⇒ ∆DBC ∽ ∆A′B′M′']], B7: [['s.cd', '∆ABC ∽ ∆ADE ⇒ ∆ABD ∽ ∆ACE']] };

  const COL = { '+': '#6fe3f5', '*': '#ffb547', '~': '#ffb547', '': '#d6e6ff' };
  const W = 300, H = 210, PAD = 30;
  const n1 = v => v.toFixed(1);
  function svg(f) {
    const P = f.P, pts = Object.values(P).map(p => p.slice());
    (f.c || []).forEach(([o, r]) => pts.push([o[0] - r, o[1] - r], [o[0] + r, o[1] + r]));
    (f.x || []).forEach(q => pts.push([q[0], q[1]]));
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const k = Math.min((W - 2 * PAD) / (x1 - x0), (H - 2 * PAD) / (y1 - y0)), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    const S = p => [W / 2 + (p[0] - cx) * k, H / 2 - (p[1] - cy) * k], Q = {}; for (const n in P) Q[n] = S(P[n]);
    const two = e => Array.isArray(e) ? [e[0], e[1]] : [e[0], e[1]];
    const sty = s => { const c = '+*~'.includes(s[0]) ? s[0] : ''; return [c, s.slice(c.length)]; };
    const line = (a, b, c) => `<path d="M${n1(a[0])} ${n1(a[1])}L${n1(b[0])} ${n1(b[1])}" stroke="${COL[c]}" stroke-width="${c ? 2.4 : 1.7}"${c === '~' ? ' stroke-dasharray="6 5"' : ''}/>`;
    const dir = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
    let g = '', inc = {}; const add = (n, d) => { (inc[n] = inc[n] || []).push(d); };
    (f.c || []).forEach(([o, r, c = '']) => { const q = S(o); g += `<circle cx="${n1(q[0])}" cy="${n1(q[1])}" r="${n1(r * k)}" stroke="${COL[c]}" stroke-width="${c ? 2.2 : 1.6}"${c === '~' ? ' stroke-dasharray="6 5"' : ''}/>`; });
    (f.arc || []).forEach(([a, b, c]) => { const p = S(ph(a)), q = S(ph(b)); g += `<path d="M${n1(p[0])} ${n1(p[1])}A${n1(k)} ${n1(k)} 0 0 0 ${n1(q[0])} ${n1(q[1])}" stroke="${COL[c]}" stroke-width="3.6"/>`; });
    // góc
    const ang = (A, B, C, c, n = 1, m = 1) => { const u = dir(B, A), v = dir(B, C), a0 = Math.atan2(u[1], u[0]); let d = Math.atan2(v[1], v[0]) - a0; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
      const lim = Math.min(Math.hypot(A[0] - B[0], A[1] - B[1]), Math.hypot(C[0] - B[0], C[1] - B[1])) * .6; let s = '';
      for (let i = 0; i < n; i++) { const r = Math.min(20 * m, lim) + i * 4, p = [B[0] + r * Math.cos(a0), B[1] + r * Math.sin(a0)], q = [B[0] + r * Math.cos(a0 + d), B[1] + r * Math.sin(a0 + d)];
        s += `<path d="M${n1(p[0])} ${n1(p[1])}A${n1(r)} ${n1(r)} 0 0 ${d > 0 ? 1 : 0} ${n1(q[0])} ${n1(q[1])}${i ? '' : `L${n1(B[0])} ${n1(B[1])}Z`}" stroke="${COL[c]}" stroke-width="1.8"${i ? '' : ` fill="${COL[c]}" fill-opacity=".28"`}/>`; } return s; };
    (f.a || []).forEach(([t, c, n, m]) => { g += ang(Q[t[0]], Q[t[1]], Q[t[2]], c, n, m); });
    const sq = (B, u, v, c) => { const r = 9; g += `<path d="M${n1(B[0] + r * u[0])} ${n1(B[1] + r * u[1])}l${n1(r * v[0])} ${n1(r * v[1])}l${n1(-r * u[0])} ${n1(-r * u[1])}" stroke="${COL[c]}" stroke-width="1.8"/>`; };
    (f.r || []).forEach(s => { const [c, t] = sty(s); sq(Q[t[1]], dir(Q[t[1]], Q[t[0]]), dir(Q[t[1]], Q[t[2]]), c); });
    (f.rp || []).forEach(([p]) => sq(S(p), [1, 0], [0, -1], '*'));
    // cạnh
    (f.e || []).forEach(e => { let c, a, b; if (Array.isArray(e)) { [a, b, c = ''] = e; } else { const q = sty(e); c = q[0]; a = q[1][0]; b = q[1][1]; } g += line(Q[a], Q[b], c); add(a, dir(Q[a], Q[b])); add(b, dir(Q[b], Q[a])); });
    (f.t || []).forEach(([t, n, c = '']) => { const [a, b] = two(t), A = Q[a], B = Q[b], u = dir(A, B), m = mid(A, B); for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * 5, x = m[0] + u[0] * o, y = m[1] + u[1] * o; g += `<path d="M${n1(x - u[1] * 5)} ${n1(y + u[0] * 5)}L${n1(x + u[1] * 5)} ${n1(y - u[0] * 5)}" stroke="${c ? COL[c] : '#fff'}" stroke-width="1.8"/>`; } });
    (f.pl || []).forEach(t => { const A = Q[t[0]], B = Q[t[1]], u = dir(A, B), m = mid(A, B, f.plk || .62); g += `<path d="M${n1(m[0] - 6 * u[0] - 5 * u[1])} ${n1(m[1] - 6 * u[1] + 5 * u[0])}L${n1(m[0])} ${n1(m[1])}L${n1(m[0] - 6 * u[0] + 5 * u[1])} ${n1(m[1] - 6 * u[1] - 5 * u[0])}" stroke="#fff" stroke-width="1.8"/>`; });
    for (const n in Q) { const q = Q[n]; if (!(f.hide || '').includes(n)) g += `<circle cx="${n1(q[0])}" cy="${n1(q[1])}" r="2.8" fill="#fff" stroke="none"/>`;
      if ((f.nolab || '').includes(n)) continue;
      let d = f.L && f.L[n] ? [f.L[n][0], -f.L[n][1]] : null, z = f.L && f.L[n] && f.L[n][2] || 1;
      if (!d) { const s = (inc[n] || [[0, 1]]).reduce((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0]), l = Math.hypot(...s); d = l > .15 ? [-s[0] / l, -s[1] / l] : [0, 1]; }
      const l = Math.hypot(...d); g += `<text x="${n1(q[0] + d[0] / l * 14 * z)}" y="${n1(q[1] + d[1] / l * 14 * z + 5)}">${n.replace("'", '′')}</text>`; }
    (f.x || []).forEach(q => { const p = S(q); g += `<text x="${n1(p[0])}" y="${n1(p[1] + 5)}">${q[2]}</text>`; });
    return `<svg viewBox="0 0 ${W} ${H}" fill="none" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${f.cap}">${g}</svg>`;
  }
  function html(id) {
    const a = F[id] ? F[id].map(f => [svg(f), f.cap]) : (ANH[id] || []).map(([s, c]) => [`<img src="img/${s}.png" alt="${c}" loading="lazy">`, c]);
    if (!a.length) return '';
    return `<div class="mh"><div class="mhh"><b>Minh họa</b>${F[id] ? '<span><i class="x"></i>đã biết</span><span><i class="v"></i>rút ra</span>' : ''}</div><div class="mhg">${a.map(([h, c]) => `<figure>${h}<figcaption class="math">${c}</figcaption></figure>`).join('')}</div></div>`;
  }
  return { html, ids: [...Object.keys(F), ...Object.keys(ANH)] };
})();
