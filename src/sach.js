// Nội dung theo sách "Tư duy hình học 9" – bản đầy đủ 12/2026: bốn kì, chín mô hình, ví dụ mới, sổ tay bài toán phụ.
// Tệp này nạp sau data.js và bổ sung vào window.GAME.
(function () {
  const G = window.GAME;
  G.ki = [
    { ma: 'GHKI', ten: 'Giữa học kì I', ky: ['giữa HKI'] },
    { ma: 'CHKI', ten: 'Cuối học kì I', ky: ['cuối HKI'] },
    { ma: 'GHKII', ten: 'Giữa học kì II', ky: ['giữa HKII'] },
    { ma: 'CHKII', ten: 'Cuối học kì II', ky: ['cuối HKII', 'vào 10'] },
  ];
  // chín mô hình (Chương 5 – 13 của sách)
  G.mh = [
    { ten: 'Tứ giác nội tiếp BMNC và bán kính AO', mota: '∆ABC nội tiếp (O); M ∈ AB, N ∈ AC sao cho AM.AB = AN.AC.', y: ['∆AMN ∽ ∆ACB nên ∠ANM = ∠ABC và ∠AMN = ∠ACB.', 'AO ⊥ MN (và ngược lại).', 'Trường hợp ∆ABC vuông tại A, đường cao AH, hai hình chiếu M, N: AMHN là hình chữ nhật; trung tuyến AE ⊥ MN.', 'Trường hợp ∆ABC nhọn, đường cao BE, CF: ∠AFE = ∠ACB và AO ⊥ EF.'] },
    { ten: 'Tam giác vuông có trung điểm, trung tuyến', mota: '∆ABC vuông tại A, M là trung điểm của cạnh huyền hoặc của một cạnh góc vuông; có thêm đường vuông góc hạ xuống trung tuyến.', y: ['Trung điểm cho phép thay một đoạn bằng đoạn khác bằng nó, nhờ đó sinh ra cặp tam giác đồng dạng mới (bài toán nhân đôi – chia đôi).', 'M là trung điểm của BC, AH là đường cao: ∠BAH = ∠MAC.', 'M là trung điểm của AC, AH ⊥ BM: MC² = MA² = MH.MB nên ∆MHC ∽ ∆MCB.'] },
    { ten: 'Tam giác nhọn nội tiếp đường tròn và các đường cao', mota: '∆ABC nhọn nội tiếp (O; R); đường cao AD, BE, CF cắt nhau tại H; AK là đường kính; M là trung điểm của BC.', y: ['∆AEF ∽ ∆ABC và AO ⊥ EF.', '∆ABD ∽ ∆AKC nên AB.AC = AD.AK = 2R.AD.', 'BHCK là hình bình hành: H, M, K thẳng hàng và AH = 2OM.', 'P là hình chiếu của B trên AK thì DP ⊥ AC.'] },
    { ten: 'Hai tiếp tuyến cắt nhau', mota: 'Từ A nằm ngoài (O; R) kẻ hai tiếp tuyến AB, AC; H là giao điểm của OA và BC; BD là đường kính.', y: ['CD // OA và CD = 2OH.', 'Đoạn OA cắt (O) tại I thì I là tâm đường tròn nội tiếp ∆ABC.', 'DC cắt BA tại P thì A là trung điểm của BP.', 'AD cắt (O) tại E thì AE.AD = AH.AO, do đó ∆AEH ∽ ∆AOD.'] },
    { ten: 'Đường kính, tiếp tuyến và dây vuông góc với đường kính', mota: '(O; R) đường kính AB; tiếp tuyến tại M cắt tiếp tuyến tại A, B ở C, D; MH ⊥ AB.', y: ['∠COD = 90°; OC // MB, OD // MA; AC.BD = R².', 'BM cắt AC tại E thì C là trung điểm của AE (bài toán ba tiếp tuyến).', 'BC, AD, MH đồng quy tại trung điểm của MH.', 'Dây PQ ⊥ AB tại I thì I là trung điểm của PQ; AB là trục đối xứng của hình.'] },
    { ten: 'Điểm chính giữa của cung', mota: '(O; R), dây AB không qua O; M là điểm chính giữa cung nhỏ AB, MN là đường kính; C trên cung lớn AB; CM cắt AB tại E.', y: ['Hai cung bằng nhau cho hai dây bằng nhau: MA = MB.', 'CM là tia phân giác của ∠ACB; CN ⊥ CM.', 'Đường kính MN vuông góc với AB tại trung điểm của AB.'] },
    { ten: 'Đường tròn nội tiếp tam giác', mota: 'Đường tròn (I; r) nội tiếp ∆ABC, tiếp xúc với BC, CA, AB tại D, E, F.', y: ['AE = AF, BD = BF, CD = CE: ba tam giác cân có sẵn.', 'AI, BI, CI là ba đường phân giác.', 'S = pr (p là nửa chu vi).'] },
    { ten: 'Hai đường tròn cắt nhau', mota: '(O; R) và (O′; r) cắt nhau tại A, B; OO′ cắt AB tại H.', y: ['OO′ là đường trung trực của dây chung AB.', 'Đường thẳng AB đi qua trung điểm của tiếp tuyến chung ngoài CD.', 'Chiếu tâm lên một dây được trung điểm của dây đó.'] },
    { ten: 'Hai đường tròn tiếp xúc ngoài', mota: '(O; R) và (O′; r) tiếp xúc ngoài tại A; BC là tiếp tuyến chung ngoài; tiếp tuyến chung trong tại A cắt BC tại M.', y: ['A nằm trên đoạn OO′ và OO′ = R + r.', 'MA = MB = MC nên ∠BAC = 90°.', 'OB // O′C (cùng vuông góc với BC).'] },
  ];
  // ví dụ tương ứng trong sách của các bài cũ
  const VD = { '1.2': '3.1', '4.9': '3.2', '4.4': '3.3', '3.10': '3.4', '3.2': '3.5', '1.7': '3.6', '1.6': '3.7', '4.7': '3.8', '3.5': '4.2', '5.9': '4.3', '1.3': '5.1', '1.5': '5.3', '1.1': '5.4', '2.1': '6.1', '2.4': '6.2', '2.3': '6.3', '2.6': '6.4', '3.1': '7.1', '3.3': '7.2', '3.7': '7.3', '3.8': '7.4', '3.9': '7.5', '4.2': '8.1', '4.1': '8.2', '4.3': '8.3', '4.6': '8.4', '5.8': '9.1', '5.4': '9.2', '5.6': '9.3', '5.1': '9.4', '5.10': '9.5' };
  G.missions.forEach(m => { if (VD[m.id]) m.vd = VD[m.id]; });

  // ---------- ví dụ mới. i(mã thẻ, nội dung[, vì sao loại]); s(khẳng định, lí do, mã thẻ)
  const i = (code, text, why) => ({ code, text, keep: why ? 0 : 1, why: why || '' });
  const s = (cm, ld, codes) => ({ cm, ld, codes: codes ? codes.split(' ') : [] });
  const them = (vd, ch, ky, m) => G.missions.push(Object.assign({ id: 'V' + vd, vd, ch, ky, truong: 'Sách Tư duy hình học 9', loai: 'sector', yl: '', hinh: 'img/v' + vd + '.png' }, m));

  them('5.2', 1, 'giữa HKII', {
    de: ['Cho tam giác ABC có ba góc nhọn (AB < AC) nội tiếp đường tròn (O), các đường cao BE, CF cắt nhau tại H.', 'a) Chứng minh bốn điểm B, C, E, F cùng thuộc một đường tròn.', 'b) Chứng minh AE.AC = AF.AB và ∠AFE = ∠ACB.', 'c) Chứng minh AO ⊥ EF.'], yl: 'c',
    kl: 'AO ⊥ EF', gt: ['∆ABC nhọn nội tiếp (O), AB < AC', 'BE ⊥ AC, CF ⊥ AB; BE cắt CF tại H'],
    huong: '∠AEF + ∠EAO = 90°.', giu: 'AE.AC = AF.AB (ý b) để có ∠AEF = ∠ABC.', noi: '∠ABC là góc trung gian: ∠AEF = ∠ABC, còn ∠OAC = 90° − ∠ABC.',
    inputs: [i('S1', 'Ý b: AE.AC = AF.AB → ∆AEF ∽ ∆ABC → ∠AEF = ∠ABC'), i('G1', '∠AOC là góc ở tâm → ∠AOC = 2∠ABC'), i('G6', 'OA = OC → ∆OAC cân tại O'), i('N1', 'Ý a: B, C, E, F cùng thuộc đường tròn đường kính BC', 'Đường tròn này không chứa A, O.'), i('Q1', 'H là trực tâm → AH ⊥ BC', 'Kết luận nói về AO, không nói về AH.'), i('K3', 'Kết luận AO ⊥ EF → đổi thành tổng hai góc nhọn bằng 90°')],
    steps: [s('∆AEF ∽ ∆ABC ⇒ ∠AEF = ∠ABC', 'AE.AC = AF.AB (ý b), ∠BAC chung (c.g.c)', 'S1'), s('∠AOC = 2∠ABC', 'Góc ở tâm và góc nội tiếp cùng chắn cung AC', 'G1'), s('∠OAC = 90° − ∠ABC', '∆OAC cân tại O; từ 2', 'G6 G7'), s('Gọi X = AO ∩ EF: ∠AEX + ∠EAX = ∠ABC + 90° − ∠ABC = 90°', 'Từ 1 và 3'), s('∠AXE = 90° ⇒ AO ⊥ EF', 'Tổng ba góc của ∆AXE', 'K3')],
    nhin: 'Kết quả AO ⊥ EF còn đúng khi E, F là hai điểm khác không?', nhinDap: 'Đúng với mọi M ∈ AB, N ∈ AC mà AM.AB = AN.AC: khi đó ∠ANM = ∠ABC và AO ⊥ MN (mô hình 1).' });

  them('7.6', 3, 'cuối HKI', {
    de: ['Cho tam giác nhọn ABC (AB < AC), các đường cao AD, BE, CF cắt nhau tại H; M là trung điểm của BC. Từ A kẻ hai tiếp tuyến AT₁, AT₂ tới đường tròn đường kính BC (T₁, T₂ là tiếp điểm). Chứng minh AT₁² = AH.AD và ba điểm T₁, H, T₂ thẳng hàng.'],
    kl: 'T₁, H, T₂ thẳng hàng', gt: ['∆ABC nhọn, đường cao AD, BE, CF cắt nhau tại H', 'M là trung điểm BC', 'AT₁, AT₂ là tiếp tuyến của đường tròn đường kính BC'],
    huong: 'HJ ⊥ AM với J = AM ∩ T₁T₂.', giu: 'AE.AC = AH.AD; MT₁ = ME = BC/2.', noi: 'AT₁² = AM² − BC²/4 = AE.AC = AH.AD, mà AJ.AM = AT₁² nên AJ.AM = AH.AD: cặp ∆AJH ∽ ∆ADM chung đỉnh A.',
    inputs: [i('T1', 'AT₁ là tiếp tuyến → MT₁ ⊥ AT₁'), i('V4', '∆AT₁M vuông → AT₁² = AM² − MT₁²'), i('S3', '∆AEH ∽ ∆ADC → AE.AC = AH.AD'), i('T2', 'Hai tiếp tuyến từ A → AM là trung trực của T₁T₂'), i('G3x', 'Góc tạo bởi tiếp tuyến và dây cung', 'Không có trong SGK, không được dùng trực tiếp.'), i('P2', 'M là trung điểm BC → đường trung bình của ∆ABC', 'Không có trung điểm thứ hai trên AB hay AC phục vụ kết luận.'), i('K1', 'Kết luận thẳng hàng → đổi thành HJ và T₁T₂ cùng vuông góc với AM tại J')],
    steps: [s('AT₁² = AM² − MT₁²', 'MT₁ ⊥ AT₁, định lí Pythagore', 'T1 V4'), s('AE.AC = AM² − ME²', 'P là trung điểm EC, MP ⊥ EC: AE.AC = AP² − PE²', 'N4 V4'), s('AT₁² = AE.AC', 'ME = MT₁ = BC/2; từ 1 và 2'), s('AE.AC = AH.AD ⇒ AT₁² = AH.AD', '∆AEH ∽ ∆ADC (g.g)', 'S3'), s('T₁T₂ ⊥ AM tại J và AJ.AM = AT₁²', 'AM là trung trực của T₁T₂; T₁J là đường cao của ∆AT₁M', 'T2 V1'), s('AJ.AM = AH.AD ⇒ ∆AJH ∽ ∆ADM ⇒ ∠AJH = 90°', 'Góc A chung; từ 4 và 5 (c.g.c)', 'S2 S1'), s('HJ và T₁T₂ cùng vuông góc với AM tại J ⇒ T₁, H, T₂ thẳng hàng', 'Từ 5 và 6', 'K1')],
    nhin: 'Khi nào nên biểu diễn “bình phương tiếp tuyến” bằng hiệu hai bình phương?', nhinDap: 'Khi cần “bình phương tiếp tuyến bằng tích cát tuyến” mà không được dùng góc tạo bởi tiếp tuyến và dây; ví dụ AB² = AD.AE ở mô hình hai tiếp tuyến cắt nhau.' });

  them('7.7', 3, 'giữa HKI', {
    de: ['Cho tam giác nhọn ABC (AB < AC) nội tiếp đường tròn (O), trực tâm H; M là trung điểm của BC và G là trọng tâm tam giác ABC. Chứng minh ba điểm H, G, O thẳng hàng và GH = 2GO.'],
    kl: 'H, G, O thẳng hàng', gt: ['∆ABC nhọn nội tiếp (O), trực tâm H', 'M là trung điểm BC; G là trọng tâm'],
    huong: '∆AGH ∽ ∆MGO với tỉ số 2.', giu: 'AG = 2GM (trọng tâm); AH ⊥ BC, OM ⊥ BC.', noi: 'Cần AH = 2OM: gọi P là trung điểm AC thì ∆HAB và ∆OMP có các cạnh tương ứng song song, tỉ số AB/MP = 2.',
    inputs: [i('P2', 'M, P là trung điểm BC, AC → MP // AB và AB = 2MP'), i('Q2', 'O là tâm đường tròn ngoại tiếp → OM ⊥ BC, OP ⊥ AC'), i('P3', 'AH, OM cùng vuông góc với BC → AH // OM'), i('S1', '∆HAB ∽ ∆OMP → AH = 2OM'), i('G2', 'AA′ là đường kính → ∠ACA′ = 90°', 'Đúng nhưng là kiến thức HKII; đề giữa HKI đi đường trung bình.'), i('V1', 'Hệ thức lượng trong tam giác vuông', '∆ABC nhọn, không có góc vuông ở A.'), i('K1', 'Kết luận thẳng hàng → hai góc ở G bằng nhau ở vị trí đối đỉnh')],
    steps: [s('MP // AB và AB = 2MP (P là trung điểm AC)', 'MP là đường trung bình của ∆ABC', 'P2'), s('OM // AH, OP // BH', 'Cùng vuông góc với BC; cùng vuông góc với AC', 'Q2 P3'), s('∆HAB ∽ ∆OMP ⇒ AH/OM = AB/MP = 2', 'Các cạnh tương ứng song song (g.g)', 'S1'), s('∠GAH = ∠GMO', 'So le trong, AH // OM', 'G5'), s('AG/GM = AH/OM = 2 ⇒ ∆AGH ∽ ∆MGO', 'G là trọng tâm; từ 3 và 4 (c.g.c)', 'S1'), s('∠AGH = ∠MGO, GH = 2GO ⇒ H, G, O thẳng hàng', 'A, G, M thẳng hàng nên hai góc đối đỉnh', 'K1')],
    nhin: 'Đường thẳng qua H, G, O có tên là gì? Cặp “nhân đôi” nào có sẵn, cặp nào phải tạo ra?', nhinDap: 'Đường thẳng Euler. Có sẵn AG = 2GM; phải tạo ra AH = 2OM.' });

  them('7.8', 3, 'giữa HKII', {
    de: ['Cho tam giác nhọn ABC (AB < AC), các đường cao AD, BE, CF cắt nhau tại H; đường thẳng EF cắt đường thẳng BC tại K. Chứng minh FB là tia phân giác của góc KFD, từ đó suy ra KB/KC = DB/DC.'],
    kl: 'KB/KC = DB/DC', gt: ['∆ABC nhọn, đường cao AD, BE, CF cắt nhau tại H', 'K = EF ∩ BC'],
    huong: 'FB là phân giác trong, FC là phân giác ngoài tại F của ∆FKD.', giu: 'Các góc vuông tại D, E, F.', noi: 'FC là phân giác của ∠DFE vì ∠HFD = ∠HBD = ∠HAE = ∠HFE.',
    inputs: [i('N1', '∠BFH = ∠BDH = 90° → B, F, H, D thuộc đường tròn đường kính BH'), i('N1', '∠AFH = ∠AEH = 90° → A, F, H, E thuộc đường tròn đường kính AH'), i('G4', '∠HBD và ∠HAE cùng phụ với ∠ACB'), i('P5', 'FB là phân giác trong → BK/BD = FK/FD'), i('S3', '∆AEH ∽ ∆ADC → AE.AC = AH.AD', 'Hệ thức trên AC, AD không cho tỉ số trên BC.'), i('N4', 'M là trung điểm BC → OM ⊥ BC', 'Đề không có điểm M.'), i('K6', 'Kết luận là tỉ lệ thức → hai tỉ số cùng bằng FK/FD')],
    steps: [s('∠HFD = ∠HBD', 'Cùng chắn cung HD của đường tròn đường kính BH', 'N1 G1'), s('∠HFE = ∠HAE', 'Cùng chắn cung HE của đường tròn đường kính AH', 'N1 G1'), s('∠HBD = ∠HAE ⇒ ∠CFD = ∠CFE', 'Cùng phụ với ∠ACB; từ 1 và 2', 'G4'), s('FB là phân giác của ∠KFD, FC là phân giác ngoài tại F của ∆FKD', 'FB ⊥ FC; ∠KFB và ∠DFB cùng phụ với hai góc bằng nhau', 'G4'), s('BK/BD = FK/FD và CK/CD = FK/FD', 'Tính chất đường phân giác trong ∆FKD', 'P5'), s('BK/BD = CK/CD ⇒ KB/KC = DB/DC', 'Từ 5', 'K6')],
    nhin: 'H có vai trò gì đối với ∆DEF?', nhinDap: 'H là tâm đường tròn nội tiếp ∆DEF, vì FC là phân giác của ∠DFE và lập luận tương tự ở D, E.' });

  them('8.5', 4, 'cuối HKI', {
    de: ['Cho đường tròn (O; R), điểm A nằm ngoài (O); AB, AC là hai tiếp tuyến (B, C là tiếp điểm), AO cắt BC tại H. Cát tuyến ADE không đi qua O (D nằm giữa A và E, tia AE nằm giữa hai tia AB, AO). Chứng minh HB là tia phân giác của góc DHE và AD/AE = HD/HE.'],
    kl: 'HB là phân giác ∠DHE', gt: ['AB, AC là tiếp tuyến của (O; R); H = AO ∩ BC', 'Cát tuyến ADE, D nằm giữa A và E'],
    huong: '∠AHD = ∠OHE (vì HB ⊥ AO).', giu: 'AH.AO = AB²; OH.OA = OB².', noi: 'Mỗi đẳng thức tích cho một cặp tam giác chung đỉnh: ∆AHD ∽ ∆AEO và ∆OHE ∽ ∆OEA. Cả hai góc cùng bằng ∠AEO.',
    inputs: [i('V1', '∆ABO vuông tại B, đường cao BH → AH.AO = AB², OH.OA = OB²'), i('N4', 'I là trung điểm DE → OI ⊥ DE → AD.AE = AO² − R²'), i('S2', 'AH.AO = AD.AE → ∆AHD ∽ ∆AEO'), i('S2', 'OH.OA = OE² → ∆OHE ∽ ∆OEA'), i('T2', 'AO là phân giác của ∠BAC', 'Kết luận nói về góc tại H, không về góc tại A.'), i('P2', 'O là trung điểm của đường kính qua B', 'Đề không kẻ đường kính qua B.'), i('G4', 'HB ⊥ AO → đổi kết luận thành ∠AHD = ∠OHE')],
    steps: [s('AH.AO = AB² và OH.OA = OB² = OE²', 'Hệ thức lượng trong ∆ABO vuông tại B', 'T1 V1'), s('AD.AE = AO² − R² = AB²', 'I là trung điểm DE, OI ⊥ DE; Pythagore', 'N4 V4'), s('AH.AO = AD.AE ⇒ ∆AHD ∽ ∆AEO ⇒ ∠AHD = ∠AEO', 'Góc A chung (c.g.c)', 'S2 S1'), s('OH.OA = OE² ⇒ ∆OHE ∽ ∆OEA ⇒ ∠OHE = ∠OEA', 'Góc O chung (c.g.c)', 'S2 S1'), s('∠AHD = ∠OHE ⇒ ∠DHB = ∠BHE', 'HB ⊥ AO: cùng phụ với hai góc bằng nhau', 'G4'), s('HD/EO = AD/AO, HE/DO = AE/AO ⇒ HD/HE = AD/AE', '∆AHD ∽ ∆AEO, ∆AHE ∽ ∆ADO; OD = OE', 'S1 K6')],
    nhin: 'Hai cặp tam giác trong bài có gì chung với bài toán hai tam giác đồng dạng chung đỉnh?', nhinDap: 'Từ (A, H, D) – (A, E, O) ghép theo cột được (A, H, E) – (A, D, O): đúng cặp dùng ở bước cuối.' });

  them('8.6', 4, 'cuối HKI', {
    de: ['Cho đường tròn (O; R), điểm A nằm ngoài (O); AB, AC là hai tiếp tuyến (B, C là tiếp điểm), AO cắt BC tại H. Cát tuyến ADE không đi qua O (D nằm giữa A và E); I là trung điểm của DE. Hai tiếp tuyến của (O) tại D và E cắt nhau tại T. Chứng minh T nằm trên đường thẳng BC. Gọi M là giao điểm của DE và BC; chứng minh OM ⊥ AT.'],
    kl: 'T thuộc BC; OM ⊥ AT', gt: ['AB, AC là tiếp tuyến của (O; R); H = AO ∩ BC', 'Cát tuyến ADE; I là trung điểm DE', 'Tiếp tuyến tại D, E cắt nhau tại T; M = DE ∩ BC'],
    huong: 'TH ⊥ AO; sau đó M là trực tâm ∆AOT.', giu: 'OH.OA = OB² = R².', noi: 'OI.OT = OD² = R² nên OH.OA = OI.OT: góc vuông tại I chuyển sang H.',
    inputs: [i('T2', 'TD, TE là tiếp tuyến → OT là trung trực của DE, OT ⊥ DE tại I'), i('V1', '∆ODT vuông tại D, đường cao DI → OI.OT = R²'), i('V1', '∆OBA vuông tại B, đường cao BH → OH.OA = R²'), i('S2', 'OH.OA = OI.OT → ∆OHT ∽ ∆OIA'), i('Q1', 'TH, AI là hai đường cao của ∆AOT → M là trực tâm'), i('P1', 'Định lí Thales', 'Hình không có cặp đường song song nào.'), i('G2', 'Góc nội tiếp chắn nửa đường tròn', 'Đề không có đường kính.'), i('K1', 'T thuộc BC → đổi thành TH ⊥ AO')],
    steps: [s('OT ⊥ DE tại I; O, I, T thẳng hàng', 'TD = TE, OD = OE', 'T2'), s('OI.OT = OD² = R²; OH.OA = OB² = R²', 'Hệ thức lượng trong ∆ODT, ∆OBA', 'T1 V1'), s('OH.OA = OI.OT ⇒ ∆OHT ∽ ∆OIA ⇒ ∠OHT = ∠OIA = 90°', 'Góc O chung (c.g.c)', 'S2 S1'), s('TH ⊥ AO và BC ⊥ AO tại H ⇒ T thuộc BC', 'Qua H chỉ có một đường vuông góc với AO', 'K1'), s('M = TH ∩ AI là trực tâm của ∆AOT', 'TH ⊥ OA, AI ⊥ OT', 'Q1'), s('OM ⊥ AT', 'OM là đường cao thứ ba của ∆AOT', 'K3')],
    nhin: 'M là gì của ∆AOT? Tam giác này đã được vẽ đủ cạnh trong đề chưa?', nhinDap: 'M là trực tâm. Cạnh AT, OT chưa có trong đề: đây là trực tâm ẩn.' });

  them('9.6', 5, 'cuối HKI', {
    de: ['Cho nửa đường tròn (O) đường kính AB, các tiếp tuyến Ax, By cùng phía. Tiếp tuyến tại điểm M của nửa đường tròn cắt Ax, By lần lượt tại C, D; H là hình chiếu của M trên AB; N là giao điểm của AD và BC. Chứng minh MN // AC, từ đó N là trung điểm của MH.'],
    kl: 'N là trung điểm MH', gt: ['Nửa (O) đường kính AB; tiếp tuyến Ax, By', 'Tiếp tuyến tại M cắt Ax, By tại C, D', 'MH ⊥ AB; N = AD ∩ BC'],
    huong: 'MN/BD = NH/BD.', giu: 'CA = CM, DB = DM; AC // BD.', noi: 'NC/NB = AC/BD = CM/MD nên MN // BD; hai tỉ số CN/CB và AN/AD bằng nhau.',
    inputs: [i('T3', 'Tiếp tuyến tại hai đầu đường kính → AC // BD'), i('T2', 'CA = CM, DB = DM'), i('P1', 'AC // BD → NC/NB = AC/BD'), i('P1', 'MN // BD → MN/BD = CN/CB'), i('T2', '∠COD = 90°', 'Đúng, nhưng kết luận nói về N và MH.'), i('V1', 'OM² = MC.MD', 'Là tích, không cho tỉ số trên AD, BC.'), i('K2', 'Kết luận trung điểm → MN = NH')],
    steps: [s('AC // BD ⇒ NC/NB = NA/ND = AC/BD', 'Cùng vuông góc với AB; hệ quả định lí Thales', 'T3 P1'), s('NC/NB = CM/MD ⇒ MN // BD', 'CA = CM, DB = DM; Thales đảo trong ∆CBD', 'T2 P1'), s('N thuộc MH', 'MN // BD nên MN ⊥ AB, mà MH ⊥ AB', 'P3'), s('MN/BD = CN/CB; NH/BD = AN/AD', 'Hệ quả định lí Thales trong ∆CBD, ∆ABD', 'P1'), s('CN/CB = AN/AD', 'Từ 1'), s('MN = NH ⇒ N là trung điểm của MH', 'Từ 4 và 5', 'K2')],
    nhin: 'Đoạn MH đóng vai trò gì trong hình thang ACDB?', nhinDap: 'MH đi qua giao điểm N hai đường chéo và song song với hai đáy: đúng bài toán đoạn qua giao điểm hai đường chéo.' });

  them('9.7', 5, 'cuối HKI', {
    de: ['Cho nửa đường tròn (O) đường kính AB. Tiếp tuyến tại M cắt các tiếp tuyến tại A, B lần lượt ở C, D; N là giao điểm của AD và BC. Giả sử M không phải là điểm chính giữa của nửa đường tròn; tiếp tuyến CD cắt đường thẳng AB tại S. Gọi X, Y lần lượt là trung điểm của AC, BD. Chứng minh bốn điểm S, X, N, Y thẳng hàng.'],
    kl: 'S, X, N, Y thẳng hàng', gt: ['AC, BD, CD là tiếp tuyến của nửa (O) đường kính AB', 'N = AD ∩ BC; S = CD ∩ AB', 'X, Y là trung điểm AC, BD'],
    huong: 'Bổ đề hình thang cho hình thang ACDB.', giu: 'AC // BD.', noi: 'S là giao điểm hai cạnh bên, N là giao điểm hai đường chéo, X và Y là trung điểm hai đáy.',
    inputs: [i('T3', 'AC, BD là tiếp tuyến tại hai đầu đường kính → AC // BD'), i('K1', 'Bốn điểm thẳng hàng → hai lần điểm trùng với Y'), i('P1', 'Thales với đỉnh S: XA/Y′B = XC/Y′D'), i('P1', 'Thales với đỉnh N: XA/Y″D = XC/Y″B'), i('T2', 'CA = CM, DB = DM', 'Kết luận chỉ cần trung điểm của hai đáy.'), i('G2', '∠AMB = 90°', 'Góc này không gắn với X, Y.')],
    steps: [s('AC // BD ⇒ ACDB là hình thang', 'Cùng vuông góc với AB', 'T3'), s('SX cắt BD tại Y′: XA/Y′B = SX/SY′ = XC/Y′D', 'Hệ quả định lí Thales, đỉnh S', 'P1'), s('XA = XC ⇒ Y′B = Y′D ⇒ Y′ trùng Y', 'Từ 2', 'K2'), s('XN cắt BD tại Y″: XA/Y″D = NX/NY″ = XC/Y″B', 'Hệ quả định lí Thales, đỉnh N', 'P1'), s('Y″D = Y″B ⇒ Y″ trùng Y ⇒ S, X, N, Y thẳng hàng', 'Từ 3 và 4', 'K1')],
    nhin: 'Dấu hiệu nào cho biết nên nghĩ tới bổ đề hình thang?', nhinDap: 'Hai đường thẳng song song cùng các điểm “giao điểm – trung điểm”.' });

  them('9.8', 5, 'cuối HKI', {
    de: ['Cho đường tròn (O; R) đường kính AB, dây CD vuông góc với AB tại H (H nằm giữa O và B). Lấy E trên cung nhỏ BC; AE cắt CD tại F. Tiếp tuyến của (O) tại E cắt đường thẳng CD tại I. Chứng minh IE = IF và IE² = IC.ID.'],
    kl: 'IE = IF; IE² = IC.ID', gt: ['(O; R) đường kính AB; CD ⊥ AB tại H', 'E thuộc cung nhỏ BC; F = AE ∩ CD', 'Tiếp tuyến tại E cắt CD tại I'],
    huong: '∠IEF = ∠IFE; IE² = IH² − HC².', giu: 'IE ⊥ OE; HC = HD.', noi: 'Cả hai góc đều có dạng “90° trừ một góc”, hai góc bị trừ bằng nhau vì ∆OAE cân.',
    inputs: [i('T1', 'IE là tiếp tuyến → IE ⊥ OE'), i('G6', 'OA = OE → ∠OEA = ∠OAE'), i('G7', '∆AHF vuông tại H → ∠AFH = 90° − ∠FAH'), i('N4', 'AB ⊥ CD → HC = HD'), i('V4', 'IE² = IO² − OE²; IO² = IH² + OH²'), i('N1', 'E, F, H, B cùng thuộc một đường tròn', 'Đúng (đường tròn đường kính BF) nhưng không cần cho IE = IF.'), i('P1', 'Định lí Thales', 'Hình không có cặp đường song song nào cần dùng.'), i('K6', 'IE = IF → ∆IEF cân tại I')],
    steps: [s('∠IEF = 90° − ∠OEA', 'IE ⊥ OE (tiếp tuyến)', 'T1'), s('∠OEA = ∠OAE = ∠FAH', '∆OAE cân tại O', 'G6'), s('∠IFE = ∠AFH = 90° − ∠FAH', 'Đối đỉnh; ∆AHF vuông tại H', 'G7'), s('∠IEF = ∠IFE ⇒ IE = IF', 'Từ 1, 2, 3', 'G6'), s('IE² = IO² − R² = IH² + OH² − (OH² + HC²) = IH² − HC²', 'Pythagore trong ∆IEO, ∆IHO, ∆OHC', 'V4'), s('IE² = (IH − HC)(IH + HD) = IC.ID', 'HC = HD vì AB ⊥ CD', 'N4')],
    nhin: 'Đường quen thuộc của bài này dùng kiến thức nào? Vì sao ta tránh?', nhinDap: 'Dùng góc tạo bởi tiếp tuyến và dây, không có trong SGK. Thay bằng “phụ của hai góc bằng nhau”.' });

  them('9.9', 5, 'cuối HKI', {
    de: ['Cho đường tròn (O; R) đường kính AB, dây CD vuông góc với AB tại H (H nằm giữa O và B). Lấy E trên cung nhỏ BC. Các đường thẳng vuông góc với CE tại C và tại E cắt đường thẳng AB lần lượt tại U, V; CE cắt đường thẳng AB tại G; CV cắt EU tại T. Chứng minh AU = BV và G, T cùng trung điểm của CU, EV thẳng hàng.'],
    kl: 'AU = BV', gt: ['(O; R) đường kính AB; C, E thuộc (O)', 'CU ⊥ CE, EV ⊥ CE (U, V ∈ AB)', 'G = CE ∩ AB; T = CV ∩ EU'],
    huong: 'O là trung điểm của UV.', giu: 'CU // EV; O là tâm, CE là dây.', noi: 'P là trung điểm CE thì OP ⊥ CE, nên OP nằm trên đường trung bình của hình thang CUVE.',
    inputs: [i('P3', 'CU, EV cùng vuông góc với CE → CU // EV'), i('N4', 'P là trung điểm dây CE → OP ⊥ CE'), i('P2', 'Đường qua trung điểm P song song hai đáy đi qua trung điểm UV'), i('B1', 'Hình thang CUVE: G là giao điểm hai cạnh bên, T là giao điểm hai đường chéo'), i('N4', 'AB ⊥ CD → HC = HD', 'Điểm D không tham gia kết luận.'), i('T1', 'Tiếp tuyến vuông góc với bán kính', 'Bài này không có tiếp tuyến.'), i('K2', 'AU = BV → O là trung điểm UV (vì OA = OB)')],
    steps: [s('CU // EV ⇒ CUVE là hình thang', 'Cùng vuông góc với CE', 'P3'), s('P là trung điểm CE ⇒ OP ⊥ CE ⇒ OP // CU // EV', 'Đường kính và dây', 'N4 P3'), s('O là trung điểm của UV', 'Đường thẳng qua trung điểm một cạnh bên, song song với hai đáy', 'P2'), s('AU = BV', 'OA = OB, OU = OV', 'K2'), s('G, T và trung điểm của CU, EV thẳng hàng', 'Bổ đề hình thang cho hình thang CUVE', 'B1')],
    nhin: '“Chiếu tâm lên dây” cho ta điều gì?', nhinDap: 'Trung điểm của dây. Vì vậy tâm O luôn nằm giữa hai đường song song vuông góc với dây tại hai đầu.' });

  them('10.1', 6, 'giữa HKII', {
    de: ['Cho đường tròn (O), dây AB không đi qua O; M là điểm chính giữa của cung nhỏ AB, MN là đường kính. Lấy C trên cung lớn AB, CM cắt AB tại E. Chứng minh MA là tiếp tuyến của đường tròn ngoại tiếp tam giác ACE và tâm O₁ của đường tròn đó nằm trên đường thẳng AN.'],
    kl: 'MA tiếp xúc (O₁); O₁ ∈ AN', gt: ['(O), dây AB; M là điểm chính giữa cung nhỏ AB', 'MN là đường kính; C thuộc cung lớn AB; E = CM ∩ AB', '(O₁) là đường tròn ngoại tiếp ∆ACE'],
    huong: '∠MAO₁ = 90°.', giu: 'Cung MA = cung MB; MN là đường kính.', noi: '∠MAO₁ = ∠MAE + ∠EAO₁ = ∠ACE + (90° − ∠ACE).',
    inputs: [i('G1', 'Cung MA = cung MB → ∠MAB = ∠ACM'), i('G1', 'Trong (O₁): ∠AO₁E = 2∠ACE'), i('G6', 'O₁A = O₁E → ∆O₁AE cân'), i('G2', 'MN là đường kính → ∠MAN = 90°'), i('S1', '∆MAE ∽ ∆MCA → MA² = ME.MC', 'Đúng nhưng không cho trực tiếp góc vuông tại A.'), i('T2', 'Hai tiếp tuyến cắt nhau', 'Chưa có tiếp tuyến nào trong giả thiết.'), i('K3', 'MA là tiếp tuyến → đổi thành MA ⊥ O₁A')],
    steps: [s('∠MAE = ∠ACE', 'Hai góc nội tiếp chắn hai cung bằng nhau MB, MA', 'G1'), s('∠AO₁E = 2∠ACE ⇒ ∠O₁AE = 90° − ∠ACE', 'Góc ở tâm của (O₁); ∆O₁AE cân tại O₁', 'G1 G6'), s('∠MAO₁ = ∠MAE + ∠EAO₁ = 90°', 'Từ 1 và 2'), s('MA là tiếp tuyến của (O₁)', 'MA ⊥ O₁A tại A thuộc (O₁)', 'T1'), s('∠MAN = 90°', 'Góc nội tiếp chắn nửa đường tròn', 'G2'), s('AO₁, AN cùng vuông góc với MA tại A ⇒ O₁ ∈ AN', 'Từ 3 và 5', 'K1')],
    nhin: 'Muốn chứng minh tiếp tuyến mà không dùng góc tạo bởi tiếp tuyến và dây thì làm thế nào?', nhinDap: 'Tính góc ở đáy của tam giác cân tạo bởi hai bán kính rồi cộng góc để được 90°.' });

  them('10.2', 6, 'giữa HKII', {
    de: ['Cho đường tròn (O; R) và dây AB không đi qua O. Gọi M là điểm chính giữa của cung nhỏ AB, MN là đường kính. Lấy C trên cung lớn AB; CM cắt AB tại E. Chứng minh (CA + CB).MA = AB.MC. Từ đó, khi C thay đổi trên cung lớn AB, xác định vị trí của C để tổng CA + CB lớn nhất.'],
    kl: '(CA + CB).MA = AB.MC', gt: ['M là điểm chính giữa cung nhỏ AB; MN là đường kính', 'C thuộc cung lớn AB; E = CM ∩ AB'],
    huong: 'AE = CA.MA/MC và EB = CB.MA/MC.', giu: 'MA = MB; ∠MAB = ∠MCA.', noi: 'Hai cặp ∆MAE ∽ ∆MCA, ∆MBE ∽ ∆MCB rồi cộng hai đẳng thức.',
    inputs: [i('G1', 'Cung MA = cung MB → ∠MAE = ∠MCA, ∠MBE = ∠MCB'), i('S1', 'Chung góc M → ∆MAE ∽ ∆MCA'), i('S1', 'Chung góc M → ∆MBE ∽ ∆MCB'), i('N4', 'Dây lớn nhất là đường kính → MC ≤ MN'), i('N4', 'MN ⊥ AB tại trung điểm của AB', 'Trung điểm của AB không có mặt trong hệ thức.'), i('G2', '∠MCN = 90°', 'Không cần cho hệ thức; vị trí C suy ra từ dây lớn nhất.'), i('K6', 'Kết luận là hệ thức → tách AB = AE + EB')],
    steps: [s('∠MAE = ∠MCA, ∠MBE = ∠MCB', 'Góc nội tiếp chắn hai cung bằng nhau', 'G1'), s('∆MAE ∽ ∆MCA ⇒ AE = CA.MA/MC', 'Góc M chung (g.g)', 'S1'), s('∆MBE ∽ ∆MCB ⇒ EB = CB.MA/MC', 'Góc M chung (g.g); MB = MA', 'S1'), s('AB = AE + EB = (CA + CB).MA/MC', 'Cộng 2 và 3', 'K6'), s('CA + CB = AB.MC/MA lớn nhất khi MC = MN, tức C trùng N', 'AB, MA không đổi; đường kính là dây lớn nhất', 'N4')],
    nhin: 'Kĩ thuật nào biến bài cực trị về một dây thay đổi?', nhinDap: 'Đưa tổng CA + CB về một biểu thức chỉ có MC thay đổi, rồi dùng “đường kính là dây lớn nhất”.' });

  them('11.1', 7, 'giữa HKII', {
    de: ['Cho tam giác ABC ngoại tiếp đường tròn (I), các tiếp điểm trên BC, CA, AB lần lượt là D, E, F. Qua A kẻ đường thẳng song song với BC, cắt các đường thẳng DE, DF lần lượt tại M₂, N₂. Chứng minh AM₂ = AN₂ = AE.'],
    kl: 'AM₂ = AN₂ = AE', gt: ['(I) nội tiếp ∆ABC, tiếp điểm D, E, F', 'M₂N₂ // BC, A ∈ M₂N₂; M₂ ∈ DE, N₂ ∈ DF'],
    huong: '∆AEM₂ cân tại A.', giu: 'CD = CE, BD = BF, AE = AF.', noi: '∠AM₂E = ∠CDE (so le trong), ∠AEM₂ = ∠CED (đối đỉnh), mà ∆CDE cân.',
    inputs: [i('T2', 'CD, CE là tiếp tuyến → CD = CE'), i('T2', 'BD = BF; AE = AF'), i('G5', 'AM₂ // BC → ∠AM₂E = ∠CDE'), i('G6', '∆CDE cân → ∠CDE = ∠CED'), i('T1', 'ID ⊥ BC', 'Bán kính tới tiếp điểm không gắn với M₂, N₂.'), i('G8', 'AI là phân giác của ∠BAC', 'Kết luận là độ dài trên đường qua A, không cần phân giác.'), i('K6', 'AM₂ = AE → ∆AEM₂ cân tại A')],
    steps: [s('CD = CE ⇒ ∠CDE = ∠CED', 'Hai tiếp tuyến kẻ từ C; ∆CDE cân tại C', 'T2 G6'), s('∠AM₂E = ∠CDE', 'So le trong, AM₂ // BC', 'G5'), s('∠AEM₂ = ∠CED', 'Hai góc đối đỉnh'), s('∠AM₂E = ∠AEM₂ ⇒ AM₂ = AE', 'Từ 1, 2, 3', 'G6'), s('Tương tự AN₂ = AF; AE = AF ⇒ AM₂ = AN₂ = AE', 'BD = BF; hai tiếp tuyến kẻ từ A', 'T2 K6')],
    nhin: 'Bốn điểm E, F, M₂, N₂ có quan hệ gì?', nhinDap: 'Cùng thuộc đường tròn tâm A bán kính AE.' });

  them('11.2', 7, 'giữa HKII', {
    de: ['Cho tam giác ABC ngoại tiếp đường tròn (I; r), các tiếp điểm trên BC, CA, AB lần lượt là D, E, F. Tiếp tuyến của (I) song song với BC (khác BC) tiếp xúc với (I) tại T và cắt AB, AC lần lượt tại U, V. Chứng minh ∠BIU = ∠CIV = 90° và FB.FU = EC.EV = r².'],
    kl: '∠BIU = 90°; FB.FU = r²', gt: ['(I; r) nội tiếp ∆ABC, tiếp điểm D, E, F', 'UV // BC là tiếp tuyến của (I) tại T; U ∈ AB, V ∈ AC'],
    huong: '∠IBU + ∠IUB = 90°.', giu: 'BI, UI là hai tia phân giác; UV // BC.', noi: 'Hai góc trong cùng phía bù nhau nên nửa tổng bằng 90°; IF là đường cao của ∆BIU vuông tại I.',
    inputs: [i('T2', 'BD, BF là tiếp tuyến → BI là phân giác của ∠UBC'), i('T2', 'UF, UT là tiếp tuyến → UI là phân giác của ∠BUV'), i('G5', 'UV // BC → ∠UBC + ∠BUV = 180°'), i('T1', 'AB tiếp xúc (I) tại F → IF ⊥ AB'), i('P1', 'UV // BC → AU/AB = AV/AC', 'Tỉ số không cho góc vuông tại I.'), i('S1', '∆AUV ∽ ∆ABC', 'Không chứa điểm I.'), i('K3', '∠BIU = 90° → tổng hai góc còn lại của ∆BIU bằng 90°')],
    steps: [s('BI là phân giác ∠UBC, UI là phân giác ∠BUV', 'Hai tiếp tuyến cắt nhau tại B, tại U', 'T2'), s('∠UBC + ∠BUV = 180°', 'Hai góc trong cùng phía, UV // BC', 'G5'), s('∠IBU + ∠IUB = 90° ⇒ ∠BIU = 90°', 'Từ 1 và 2; tổng ba góc của ∆BIU', 'G8 G7'), s('IF ⊥ BU ⇒ FB.FU = IF² = r²', 'IF là đường cao của ∆BIU vuông tại I', 'T1 V1'), s('Tương tự ∠CIV = 90°, EC.EV = r²', 'Đổi vai B, U, F thành C, V, E')],
    nhin: 'Góc vuông trong bài sinh ra từ đâu?', nhinDap: 'Từ nửa tổng của hai góc trong cùng phía bù nhau – cách sinh góc vuông hay gặp với đường tròn nội tiếp.' });

  them('12.1', 8, 'cuối HKI', {
    de: ['Cho hai đường tròn (O; R), (O′; r) cắt nhau tại A, B. Tiếp tuyến chung ngoài CD (C thuộc (O), D thuộc (O′), CD gần A hơn) cắt đường thẳng AB tại I. Chứng minh I là trung điểm của CD và ∠CAD + ∠CBD = 180°.'],
    kl: 'I là trung điểm CD', gt: ['(O; R) và (O′; r) cắt nhau tại A, B', 'CD là tiếp tuyến chung ngoài; I = CD ∩ AB'],
    huong: 'IC² = IA.IB = ID².', giu: 'OC ⊥ CD, O′D ⊥ CD; OO′ là trung trực của AB.', noi: 'IC² = IO² − R² và IA.IB = IH² − HA² = IO² − R². Từ IC² = IA.IB có ∆ICA ∽ ∆IBC.',
    inputs: [i('T1', 'CD là tiếp tuyến → OC ⊥ CD, O′D ⊥ CD'), i('N4', 'OO′ ⊥ AB tại trung điểm H của AB'), i('V4', 'IC² = IO² − R²; IA.IB = IH² − HA²'), i('S2', 'IC² = IA.IB → ∆ICA ∽ ∆IBC'), i('P3', 'OC // O′D (cùng vuông góc với CD)', 'Đúng nhưng I không nằm trên OC, O′D.'), i('G2', 'Góc chắn nửa đường tròn', 'Đề không kẻ đường kính nào.'), i('K2', 'Kết luận trung điểm → IC² và ID² cùng bằng IA.IB')],
    steps: [s('IC² = IO² − R²', 'OC ⊥ CD; Pythagore', 'T1 V4'), s('OO′ ⊥ AB tại trung điểm H ⇒ IA.IB = IH² − HA²', 'Đường nối tâm là trung trực của dây chung', 'N4'), s('IH² − HA² = (IO² − OH²) − (R² − OH²) = IO² − R²', 'Pythagore trong ∆IHO, ∆AHO', 'V4'), s('IC² = IA.IB; tương tự ID² = IA.IB ⇒ IC = ID', 'Từ 1, 2, 3', 'K2'), s('∆ICA ∽ ∆IBC, ∆IDA ∽ ∆IBD ⇒ ∠ICA = ∠IBC, ∠IDA = ∠IBD', 'Góc I chung (c.g.c)', 'S2 S1'), s('∠CBD = ∠ICA + ∠IDA = 180° − ∠CAD', 'Tổng ba góc của ∆ACD', 'G7')],
    nhin: 'Đường thẳng chứa dây chung có tính chất gì đối với mọi tiếp tuyến chung?', nhinDap: 'Nó đi qua trung điểm của đoạn nối hai tiếp điểm.' });

  them('12.2', 8, 'cuối HKI', {
    de: ['Cho hai đường tròn (O), (O′) cắt nhau tại A, B. Một đường thẳng d qua A cắt (O), (O′) lần thứ hai tại M, N (A nằm giữa M và N). Dựng hình bình hành AOLO′. Chứng minh LM = LN; suy ra khi d quay quanh A, đường trung trực của MN luôn đi qua một điểm cố định.'],
    kl: 'LM = LN', gt: ['(O), (O′) cắt nhau tại A, B', 'd qua A cắt (O), (O′) tại M, N (A nằm giữa)', 'AOLO′ là hình bình hành'],
    huong: 'Hình chiếu L′ của L lên d là trung điểm của MN.', giu: 'Chiếu O, O′ lên d được trung điểm P, Q của AM, AN.', noi: 'K là trung điểm chung của OO′ và AL; hình chiếu K′ của K là trung điểm của cả PQ và AL′.',
    inputs: [i('N4', 'OP ⊥ AM, O′Q ⊥ AN → P, Q là trung điểm AM, AN'), i('P4', 'AOLO′ là hình bình hành → K là trung điểm OO′ và AL'), i('P2', 'KK′ là đường trung bình của hình thang OPQO′ → K′ là trung điểm PQ'), i('P2', 'KK′ // LL′ trong ∆ALL′ → K′ là trung điểm AL′'), i('N4', 'OO′ là trung trực của AB', 'Điểm B không tham gia kết luận.'), i('G1', 'Góc nội tiếp cùng chắn cung AB', 'Kết luận là độ dài, không cần góc.'), i('N5', 'LM = LN → L thuộc trung trực của MN')],
    steps: [s('P, Q (hình chiếu của O, O′ lên d) là trung điểm của AM, AN', 'Đường kính vuông góc với dây', 'N4'), s('K = OO′ ∩ AL là trung điểm của OO′ và AL', 'Tính chất hình bình hành', 'P4'), s('OP // KK′ // O′Q ⇒ K′ là trung điểm của PQ', 'Đường trung bình của hình thang OPQO′', 'P3 P2'), s('KK′ // LL′ ⇒ K′ là trung điểm của AL′', 'Đường trung bình của ∆ALL′', 'P2'), s('AL′ = 2AK′ = AQ − AP = (AN − AM)/2 ⇒ L′ là trung điểm của MN', 'Đo theo hướng từ M đến N; từ 1, 3, 4', 'K2'), s('LL′ là trung trực của MN ⇒ LM = LN; trung trực của MN luôn qua L cố định', 'Từ 5', 'N5')],
    nhin: 'Trung điểm S của MN chạy trên đường nào khi d quay quanh A?', nhinDap: '∠ASL = 90° nên S chạy trên đường tròn đường kính AL cố định.' });

  them('13.1', 9, 'giữa HKII', {
    de: ['Cho hai đường tròn (O; R), (O′; r) (R > r) tiếp xúc ngoài tại A; BC là một tiếp tuyến chung ngoài (B thuộc (O), C thuộc (O′)). CA cắt (O) tại điểm thứ hai D, BA cắt (O′) tại điểm thứ hai E. Chứng minh B, O, D thẳng hàng, C, O′, E thẳng hàng và ba đường thẳng BC, DE, OO′ đồng quy.'],
    kl: 'BC, DE, OO′ đồng quy', gt: ['(O; R), (O′; r) tiếp xúc ngoài tại A, R > r', 'BC là tiếp tuyến chung ngoài', 'CA cắt (O) tại D; BA cắt (O′) tại E'],
    huong: 'Bổ đề hình thang cho hình thang BDEC.', giu: 'MA = MB = MC nên ∠BAC = 90°.', noi: 'BD, CE là hai đường kính và BD // CE, nên O, O′ là trung điểm hai đáy của hình thang BDEC.',
    inputs: [i('T2', 'Tiếp tuyến chung trong tại A cắt BC tại M → MA = MB = MC'), i('V2', 'MA = BC/2 → ∠BAC = 90°'), i('G2', '∠BAD = 90° → BD là đường kính của (O)'), i('T1', 'OB ⊥ BC, O′C ⊥ BC → BD // CE'), i('B1', 'Hình thang BDEC có O, O′ là trung điểm hai đáy'), i('V1', 'BC² = 4Rr', 'Độ dài BC không cần cho đồng quy.'), i('N4', 'OO′ vuông góc với tiếp tuyến chung trong', 'Đúng, nhưng kết luận chỉ cần O, O′ thẳng hàng với giao điểm của BC và DE.'), i('K5', 'Đồng quy → gọi W = BC ∩ DE, chứng minh W, O, O′ thẳng hàng')],
    steps: [s('MA = MB = MC ⇒ ∠BAC = 90°', 'Hai tiếp tuyến cắt nhau; trung tuyến bằng nửa cạnh', 'T2 V2'), s('∠BAD = 90° ⇒ BD là đường kính: B, O, D thẳng hàng', 'D nằm trên tia đối của tia AC', 'G2'), s('Tương tự CE là đường kính: C, O′, E thẳng hàng', 'Đổi vai hai đường tròn'), s('BD // CE ⇒ BDEC là hình thang', 'Cùng vuông góc với BC', 'T1 P3'), s('W = BC ∩ DE thì W, O, O′ thẳng hàng', 'Bổ đề hình thang: O, O′ là trung điểm hai đáy', 'B1'), s('BC, DE, OO′ đồng quy tại W', 'Từ 5', 'K5')],
    nhin: 'Điều kiện R > r dùng ở bước nào?', nhinDap: 'Để BD > CE, khi đó hai cạnh bên BC và DE mới cắt nhau tại W.' });

  them('13.2', 9, 'cuối HKI', {
    de: ['Cho hai đường tròn (O; R), (O′; r) tiếp xúc ngoài tại A. Kẻ tiếp tuyến OA₁ tới (O′) và tiếp tuyến O′B₁ tới (O) (A₁, B₁ là tiếp điểm, nằm cùng phía đối với OO′); OA₁ cắt O′B₁ tại I₂. Chứng minh I₂A là tia phân giác của góc OI₂O′.'],
    kl: 'I₂A là phân giác ∠OI₂O′', gt: ['(O; R), (O′; r) tiếp xúc ngoài tại A', 'OA₁ là tiếp tuyến của (O′); O′B₁ là tiếp tuyến của (O)', 'I₂ = OA₁ ∩ O′B₁'],
    huong: 'AO/AO′ = I₂O/I₂O′.', giu: 'AO = R, AO′ = r; O′A₁ ⊥ OA₁, OB₁ ⊥ O′B₁.', noi: 'Tính diện tích ∆OI₂O′ theo hai cách: I₂O.r = I₂O′.R.',
    inputs: [i('T1', 'OA₁ là tiếp tuyến → O′A₁ ⊥ OI₂, O′A₁ = r'), i('T1', 'O′B₁ là tiếp tuyến → OB₁ ⊥ O′I₂, OB₁ = R'), i('K6', '2S(OI₂O′) = I₂O.r = I₂O′.R → I₂O/I₂O′ = R/r'), i('P5', 'Đường phân giác chia cạnh đối diện theo tỉ số hai cạnh kề'), i('V4', 'OA₁² = OO′² − r²', 'Độ dài tiếp tuyến không có mặt trong tỉ số cần dùng.'), i('P1', 'Định lí Thales', 'O′A₁ và OB₁ không song song.')],
    steps: [s('O′A₁ ⊥ OI₂ và O′A₁ = r; OB₁ ⊥ O′I₂ và OB₁ = R', 'Tiếp tuyến vuông góc với bán kính', 'T1'), s('2S(OI₂O′) = I₂O.r = I₂O′.R ⇒ I₂O/I₂O′ = R/r', 'Hai cách tính diện tích ∆OI₂O′', 'K6'), s('AO/AO′ = R/r = I₂O/I₂O′', 'A thuộc đoạn OO′, AO = R, AO′ = r'), s('Phân giác của ∠OI₂O′ cắt OO′ tại điểm chia theo tỉ số I₂O/I₂O′ nên trùng A', 'Tính chất đường phân giác', 'P5')],
    nhin: 'Công cụ nào đổi tỉ số hai cạnh thành tỉ số hai đường cao?', nhinDap: 'Diện tích. Ở đây hai đường cao chính là hai bán kính đi tới tiếp điểm.' });

  G.missions.forEach(m => { m.inputs.forEach(x => { if (x.code === 'G3x') x.code = ''; }); });

  // ---------- SỔ TAY BÀI TOÁN PHỤ (Chương 2 của sách). ki: kì bắt đầu dùng được (0..3); hoi.a[0] là đáp án đúng
  G.st = [
    { id: 'B1', the: 'B1', loai: 'chinh', ki: 0, ten: 'Bổ đề hình thang', hinh: ['s.ht'],
      dau: 'Đề có hai đường thẳng song song; kết luận là thẳng hàng, đồng quy hoặc trung điểm trên một trong hai đường đó.',
      de: 'Cho hình thang ABCD (AB // CD). Hai cạnh bên AD, BC cắt nhau tại S; hai đường chéo AC, BD cắt nhau tại O. Gọi M, N lần lượt là trung điểm của AB, CD. Khi đó bốn điểm S, M, O, N thẳng hàng.',
      cm: ['Gọi N′ = SM ∩ CD. AB // CD nên AM/DN′ = SM/SN′ = MB/N′C (hệ quả của định lí Thales).', 'AM = MB nên DN′ = N′C: N′ trùng N, tức S, M, N thẳng hàng.', 'Gọi N″ = OM ∩ CD. AM/CN″ = OM/ON″ = MB/DN″ nên CN″ = DN″: N″ trùng N, tức O, M, N thẳng hàng.'],
      nx: 'Hãy lấy các trung điểm và tìm hình thang, kể cả hình thang chưa được vẽ đủ cạnh.',
      hoi: { q: 'Hình thang ACDK (AK // CD) có hai cạnh bên AC, KD cắt nhau tại T, H là trung điểm của AK. Đường thẳng TH đi qua điểm nào?', a: ['Trung điểm của CD', 'Trung điểm của KD', 'Giao điểm của AK và CD'], e: 'T là giao điểm hai cạnh bên, H là trung điểm một đáy, nên TH đi qua trung điểm của đáy kia.' } },
    { id: 'B2', the: 'B2', loai: 'mo', cha: 'B1', ki: 0, ten: 'Trung tuyến chia đôi đoạn song song', hinh: ['s.1a'],
      dau: 'Trong một tam giác có một đoạn song song với một cạnh và có trung tuyến ứng với cạnh đó.',
      de: 'Cho tam giác ABC, đoạn thẳng EF // BC (E ∈ AB, F ∈ AC). Trung tuyến AM cắt EF tại I. Khi đó I là trung điểm của EF.',
      cm: ['EI/BM = AI/AM = IF/MC (hệ quả của định lí Thales).', 'BM = MC nên EI = IF.'],
      nx: 'Đây là nửa đầu của bổ đề hình thang cho hình thang EFCB, với giao điểm hai cạnh bên là A.',
      hoi: { q: '∆BPC có K là trung điểm của PC, đoạn AH // PC (A ∈ BP, H ∈ BC). BK cắt AH tại I. Khẳng định nào đúng?', a: ['I là trung điểm của AH', 'I là trung điểm của BK', 'I là trọng tâm của ∆BPC'], e: 'BK là trung tuyến ứng với cạnh PC, AH // PC nên BK chia đôi AH.' } },
    { id: 'B3', the: 'B3', loai: 'mo', cha: 'B1', ki: 0, ten: 'Đoạn qua giao điểm hai đường chéo', hinh: ['s.1b'],
      dau: 'Trong hình thang có đoạn song song với hai đáy và đi qua giao điểm hai đường chéo.',
      de: 'Cho hình thang ABCD (AB // CD), hai đường chéo cắt nhau tại O. Đường thẳng qua O song song với hai đáy cắt AD, BC lần lượt tại P, Q. Khi đó O là trung điểm của PQ.',
      cm: ['OP/DC = AO/AC và OQ/DC = BO/BD (hệ quả của định lí Thales trong ∆ADC, ∆BDC).', 'AO/OC = AB/CD = BO/OD nên AO/AC = BO/BD. Do đó OP = OQ.'],
      nx: 'Hay gặp ở hình ba tiếp tuyến: MH đi qua giao điểm N của AD và BC nên N là trung điểm của MH.',
      hoi: { q: 'Hình thang ABCD (AB // CD), O = AC ∩ BD, PQ qua O và PQ // AB (P ∈ AD, Q ∈ BC), PQ = 8 cm. Độ dài OP là', a: ['4 cm', '8 cm', 'không tính được'], e: 'O là trung điểm của PQ nên OP = PQ/2 = 4 cm.' } },
    { id: 'B6', the: 'B6', loai: 'chinh', ki: 0, ten: 'Tam giác nhân đôi – chia đôi', hinh: ['s.nda', 's.ndb'],
      dau: 'Có sẵn một cặp tam giác đồng dạng và một trung điểm trên một cạnh (hoặc một đoạn gấp đôi cạnh tương ứng).',
      de: 'Cho ∆ABC ∽ ∆A′B′C′. a) Gọi M, M′ là trung điểm của BC, B′C′ thì ∆ABM ∽ ∆A′B′M′. b) Lấy D trên tia BA sao cho BD = 2BA thì ∆DBC ∽ ∆A′B′M′.',
      cm: ['Gọi k = AB/A′B′ = BC/B′C′; góc B giữ nguyên.', 'Ý a: BM/B′M′ = (BC/2)/(B′C′/2) = k nên ∆ABM ∽ ∆A′B′M′ (c.g.c).', 'Ý b: DB/A′B′ = 2k và BC/B′M′ = 2k nên ∆DBC ∽ ∆A′B′M′ (c.g.c).'],
      nx: 'Chia đôi cả hai cạnh tương ứng thì tỉ số không đổi; nhân đôi một cạnh và chia đôi cạnh tương ứng của tam giác kia thì cả hai tỉ số cùng gấp đôi.',
      hoi: { q: '∆BHA ∽ ∆DCB; M là trung điểm của HA, H là trung điểm của CB. Cặp tam giác đồng dạng mới là', a: ['∆BHM ∽ ∆DCH', '∆BHM ∽ ∆DHC', '∆BMA ∽ ∆DCH'], e: 'HA ứng với CB; thay A bằng trung điểm M, thay B (ứng với A) bằng trung điểm H: ∆BHM ∽ ∆DCH.' } },
    { id: 'B7', the: 'B7', loai: 'chinh', ki: 0, ten: 'Hai tam giác đồng dạng chung đỉnh', hinh: ['s.cd'],
      dau: 'Có hai tam giác đồng dạng chung một đỉnh; kết luận cần một góc hoặc một tỉ số giữa các đoạn nối “chéo” hai tam giác đó.',
      de: 'Cho ∆ABC ∽ ∆ADE (A ứng với A, B ứng với D, C ứng với E), hai tam giác cùng hướng. Khi đó ∆ABD ∽ ∆ACE.',
      cm: ['AB/AD = AC/AE ⟹ AB/AC = AD/AE.', '∠BAD = ∠CAE (cùng bằng ∠BAC ± ∠CAD = ∠DAE ± ∠CAD).', 'Vậy ∆ABD ∽ ∆ACE (c.g.c).'],
      nx: 'Viết hai tam giác thành hai hàng (A, B, C) và (A, D, E): đề cho cặp ghép theo hàng, kết luận là cặp ghép theo cột (A, B, D) và (A, C, E).',
      hoi: { q: '∆EHF ∽ ∆EKC, hai tam giác cùng hướng. Cặp “theo cột” là', a: ['∆EHK ∽ ∆EFC', '∆EHC ∽ ∆EKF', '∆EHK ∽ ∆ECF'], e: 'Hai hàng (E, H, F) và (E, K, C); đọc theo cột: (E, H, K) và (E, F, C).' } },
    { id: 'M3', loai: 'mo', cha: 'B7', ki: 0, ten: 'Tính chất tứ giác nội tiếp mà không chứng minh nội tiếp', hinh: ['s.m3'],
      dau: 'Có đẳng thức tích dạng EB.EA = ED.EC từ ý trước, cần các cặp góc bằng nhau nhưng chưa học (hoặc không được dùng) dấu hiệu tứ giác nội tiếp.',
      de: 'Cho tứ giác ABCD; BA và CD cắt nhau tại E, AD và BC cắt nhau tại F, hai đường chéo cắt nhau tại G. Biết EB.EA = ED.EC. Khi đó các cặp góc cùng nhìn một cạnh của tứ giác bằng nhau và FD.FA = FC.FB.',
      cm: ['EB/EC = ED/EA, góc E chung ⟹ ∆EBD ∽ ∆ECA (c.g.c) ⟹ ∠BAC = ∠BDC.', '∆ABG ∽ ∆DCG (g.g) ⟹ GD/GC = GA/GB.', '∆AGD ∽ ∆BGC (c.g.c) ⟹ ∠CAD = ∠CBD, ∠ADB = ∠ACB.', '∆ACF ∽ ∆BDF (g.g) ⟹ FD.FA = FC.FB.'],
      nx: 'Rút ra sau đề Ái Mộ giữa HKI (đề 3), ý b: AB.AE = AC.AD.' },
    { id: 'TT', loai: 'kt', ki: 0, ten: 'Kỹ thuật phát hiện trực tâm ẩn', hinh: ['s.d1', 's.d2'],
      dau: 'Dấu hiệu 1: một điểm là giao của hai đường thẳng lần lượt vuông góc với hai đường thẳng cắt nhau. Dấu hiệu 2: kết luận là vuông góc, đồng quy hoặc thẳng hàng và đường cần xét đi qua giao điểm đó.',
      de: 'Nếu CA ⊥ SB, BD ⊥ SC và CA cắt BD tại M thì M là trực tâm của ∆SBC, do đó SM ⊥ BC.',
      cm: ['Đưa kết luận về dạng hai đường thẳng vuông góc.', 'Tìm tam giác có một cạnh nằm trên đường thứ hai và nhận đường thứ nhất làm đường cao; kiểm tra hai đường cao còn lại có cắt nhau trên đường thứ nhất không.', 'Nếu chưa tìm được, kẻ thêm một đường song song (thường là đường trung bình) để đổi cặp đường rồi làm lại bước 2.'], quytrinh: true,
      nx: 'Khi đã có trực tâm H của ∆ABC, trên hình luôn có thêm ba trực tâm khác: A là trực tâm ∆HBC, B là trực tâm ∆HCA, C là trực tâm ∆HAB.' },
    { id: 'B4', the: 'B4', loai: 'mo', cha: 'B1', ki: 1, ten: 'Ba tiếp tuyến', hinh: ['s.1c'],
      dau: 'Đường tròn đường kính AB có tiếp tuyến tại A (hoặc B) và tiếp tuyến tại một điểm M khác; thường kèm MH ⊥ AB.',
      de: 'Cho đường tròn (O) đường kính AB, M thuộc đường tròn. Tiếp tuyến tại M cắt tiếp tuyến tại A ở C; BM cắt AC tại E; MH ⊥ AB tại H. Khi đó C là trung điểm của AE và BC đi qua trung điểm của MH.',
      cm: ['∠AMB = 90° (OM = OA = OB) nên ∠AME = 90°.', 'CA = CM nên ∠CMA = ∠CAM, do đó ∠CME = ∠CEM và CM = CE. Vậy CA = CE.', 'MH // AE (cùng vuông góc với AB); trung tuyến BC của ∆BAE chia đôi MH.'],
      nx: 'Bước cuối dùng bài toán trung tuyến chia đôi đoạn song song.',
      hoi: { q: 'Đường kính AB, tiếp tuyến tại A và M cắt nhau tại C, BM cắt AC tại E, AE = 10 cm. Độ dài CM là', a: ['5 cm', '10 cm', '2,5 cm'], e: 'C là trung điểm của AE và CM = CA = AE/2 = 5 cm.' } },
    { id: 'B5', the: 'B5', loai: 'mo', cha: 'B1', ki: 1, ten: 'Hai tiếp tuyến và đường kính', hinh: ['L45'],
      dau: 'Hai tiếp tuyến AB, AC cắt nhau và có đường kính BD (hoặc CD) đi qua một tiếp điểm.',
      de: 'Cho AB, AC là hai tiếp tuyến của (O), BD là đường kính. DC cắt BA tại P. Khi đó A là trung điểm của BP.',
      cm: ['∠BCP = 90° (∠BCD chắn nửa đường tròn).', '∠ACP = 90° − ∠ACB = 90° − ∠ABC = ∠APC nên AP = AC.', 'AC = AB nên AP = AB.'],
      nx: 'Là tính chất (3) của mô hình hai tiếp tuyến cắt nhau; hay dùng nối tiếp với bài toán trung tuyến chia đôi đoạn song song.',
      hoi: { q: 'AB, AC là tiếp tuyến của (O), BD là đường kính, P = DC ∩ BA. Biết AC = 6 cm, độ dài BP là', a: ['12 cm', '6 cm', '3 cm'], e: 'A là trung điểm của BP và AB = AC = 6 cm nên BP = 12 cm.' } },
    { id: 'T3', loai: 'kt', ki: 2, ten: 'Trực tâm ẩn: hai góc vuông nội tiếp', hinh: ['s.d3'],
      dau: 'Dấu hiệu 3: hình có góc nội tiếp chắn nửa đường tròn ở hai điểm khác nhau.',
      de: 'Cho đường tròn đường kính AB, C và D thuộc đường tròn; E = AC ∩ BD, H = AD ∩ BC. Khi đó H là trực tâm của ∆EAB và EH ⊥ AB.',
      cm: ['∠ACB = ∠ADB = 90° (chắn nửa đường tròn).', 'AD, BC là hai đường cao của ∆EAB, cắt nhau tại H.', 'Vậy H là trực tâm và EH ⊥ AB.'],
      nx: 'Hai dây tạo ra hai góc vuông thường là hai đường cao của một tam giác có đỉnh nằm ngoài đường tròn.' },
    { id: 'DX', loai: 'mo', cha: 'B6', ki: 2, ten: 'Điểm đối xứng của trực tâm qua một cạnh', hinh: ['b3.10'],
      dau: 'Đề có trực tâm và một đường cao kéo dài cắt đường tròn ngoại tiếp.',
      de: 'Cho ∆ABC nhọn nội tiếp (O), trực tâm H; đường cao AD cắt (O) tại E (E khác A). Khi đó D là trung điểm của HE.',
      cm: ['∠HCD = ∠HAB (cùng phụ với ∠ABC).', '∠BAE = ∠BCE (cùng chắn cung BE) nên ∠HCD = ∠ECD.', '∆CHE có CD vừa là đường cao vừa là phân giác nên cân tại C; D là trung điểm của HE.'],
      nx: 'Trung điểm “ẩn” này là nơi bài toán nhân đôi – chia đôi hay được dùng (đề vào 10 Hà Nội 2025).' },
  ];
  // bài áp dụng trong game (theo Chương 3 – 13 của sách)
  G.ap = {
    B1: ['4.9', 'V9.7', 'V9.9', 'V13.1'], B2: ['1.2', '4.5', '5.5', '5.6'], B3: ['V9.6'], B4: ['5.4', '5.5', '5.6'], B5: ['4.5'],
    B6: ['2.2', '2.3', 'V7.7', '4.4', '5.1', '5.3', '2.6', '5.7', '3.8', '3.9', '5.10', '3.10'],
    B7: ['4.6', 'V7.6', 'V8.5', 'V8.6', '3.2', '3.4', '3.5', '4.8', '1.7'], M3: ['3.1'],
    TT: ['1.1', 'V8.6', '4.7', '1.6', '5.9'], T3: ['5.9'], DX: ['3.10'],
  };
  G.missions.forEach(m => { m.boost = Object.keys(G.ap).filter(k => k[0] === 'B' && G.ap[k].includes(m.id)); });
  // phòng tách lớp: xếp theo trình tự thời gian
  G.vdOrder = ['1.2', '4.5', '5.5', '4.4', '3.2', '4.9', '3.10', '1.7'];
  G.vdOrder.forEach((id, k) => { G.missions.find(m => m.id === id).so = k + 1; });
})();
