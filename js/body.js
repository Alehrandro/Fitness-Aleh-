/* Disciplina Fit — homem ilustrado (frente e costas) + marcadores do mapa muscular.
   Todas as coordenadas estão em "pixels de referência" (largura 924), mesma grade do layout. */
(function () {
  'use strict';

  const SK = '#c98d67', SKL = '#e0aa85', SKD = '#a56c4c', SKX = '#7c4a33', HAIR = '#6a4a30';
  const mir = (cx, s) => `<g transform="translate(${2 * cx} 0) scale(-1 1)">${s}</g>`;
  const both = (cx, s) => s + mir(cx, s);
  const ln = (d, c, w, o, extra) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o != null ? ` opacity="${o}"` : ''}${extra || ''}/>`;
  const MUS = 'fill="url(#bmMus)" stroke="rgba(70,36,20,.5)" stroke-width="3" stroke-linejoin="round"';

  const defs = () => `<defs>
    <radialGradient id="bmMus" cx="42%" cy="38%" r="75%"><stop offset="0" stop-color="${SKL}"/><stop offset=".6" stop-color="${SK}"/><stop offset="1" stop-color="${SKD}"/></radialGradient>
    <linearGradient id="bmSkin" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${SKD}"/><stop offset=".35" stop-color="${SK}"/><stop offset=".55" stop-color="${SKL}"/><stop offset="1" stop-color="${SKD}"/></linearGradient>
    <linearGradient id="bmShort" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#17171a"/><stop offset=".5" stop-color="#232327"/><stop offset="1" stop-color="#141417"/></linearGradient>
    <linearGradient id="bmFace" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${SKL}"/><stop offset="1" stop-color="${SK}"/></linearGradient>
  </defs>`;

  /* ---------- peças comuns ---------- */
  const shorts = (cx) => {
    const d = `M${cx - 104} 930 L${cx + 104} 930 C${cx + 126} 1010 ${cx + 148} 1110 ${cx + 158} 1200 C${cx + 122} 1212 ${cx + 62} 1210 ${cx + 28} 1198 C${cx + 16} 1190 ${cx + 8} 1175 ${cx} 1165 C${cx - 8} 1175 ${cx - 16} 1190 ${cx - 28} 1198 C${cx - 62} 1210 ${cx - 122} 1212 ${cx - 158} 1200 C${cx - 148} 1110 ${cx - 126} 1010 ${cx - 104} 930 Z`;
    return `<path d="${d}" fill="url(#bmShort)" stroke="#303036" stroke-width="3"/>
      <path d="M${cx - 104} 930 L${cx + 104} 930 L${cx + 108} 968 C${cx + 60} 982 ${cx - 60} 982 ${cx - 108} 968 Z" fill="#2a2a2f" stroke="#3a3a41" stroke-width="2"/>
      <path d="M${cx - 150} 1194 C${cx - 100} 1204 ${cx - 50} 1200 ${cx - 30} 1192" fill="none" stroke="#303036" stroke-width="3"/>
      <path d="M${cx + 150} 1194 C${cx + 100} 1204 ${cx + 50} 1200 ${cx + 30} 1192" fill="none" stroke="#303036" stroke-width="3"/>`;
  };
  const shoe = (side) => `<path d="M${side + 14} 1572 L${side + 78} 1572 L${side + 80} 1650 C${side + 80} 1690 ${side + 56} 1714 ${side + 6} 1720 L${side - 18} 1720 C${side - 28} 1696 ${side - 14} 1668 ${side + 8} 1646 Z" fill="#17171a" stroke="#2c2c31" stroke-width="3"/>
    <path d="M${side - 18} 1704 L${side + 80} 1696 L${side + 78} 1724 L${side - 20} 1726 Z" fill="#e9e9ec"/>
    <path d="M${side + 20} 1600 L${side + 58} 1600" stroke="#34343a" stroke-width="3" stroke-linecap="round"/>`;
  const head = (cx, front) => {
    const hair = front
      ? `<path d="M${cx - 70} 442 C${cx - 76} 380 ${cx - 36} 340 ${cx + 4} 342 C${cx + 48} 342 ${cx + 76} 382 ${cx + 68} 442 C${cx + 62} 410 ${cx + 40} 394 ${cx} 392 C${cx - 38} 392 ${cx - 62} 410 ${cx - 70} 442 Z" fill="${HAIR}"/>
         <path d="M${cx - 50} 388 C${cx - 30} 362 ${cx + 10} 356 ${cx + 52} 380" fill="none" stroke="#8a6342" stroke-width="7" stroke-linecap="round" opacity=".7"/>`
      : `<path d="M${cx - 68} 452 C${cx - 78} 372 ${cx - 36} 340 ${cx} 340 C${cx + 40} 340 ${cx + 80} 372 ${cx + 68} 452 C${cx + 62} 500 ${cx + 40} 532 ${cx} 536 C${cx - 40} 532 ${cx - 62} 500 ${cx - 68} 452 Z" fill="${HAIR}"/>
         <path d="M${cx - 52} 420 C${cx - 20} 400 ${cx + 24} 400 ${cx + 52} 420 M${cx - 48} 470 C${cx - 16} 452 ${cx + 20} 452 ${cx + 48} 470" fill="none" stroke="#8a6342" stroke-width="6" stroke-linecap="round" opacity=".6"/>`;
    const ears = `<ellipse cx="${cx - 66}" cy="456" rx="11" ry="20" fill="${SKD}"/><ellipse cx="${cx + 66}" cy="456" rx="11" ry="20" fill="${SKD}"/>`;
    const neck = `<path d="M${cx - 38} 520 L${cx - 40} 600 Q${cx} 628 ${cx + 40} 600 L${cx + 38} 520 Z" fill="${SKD}"/><path d="M${cx - 30} 540 L${cx - 32} 596 Q${cx} 616 ${cx + 32} 596 L${cx + 30} 540 Z" fill="${SK}"/>`;
    if (!front) return neck + ears + hair;
    return neck + ears + `<path d="M${cx - 64} 436 C${cx - 64} 506 ${cx - 36} 548 ${cx} 550 C${cx + 36} 548 ${cx + 64} 506 ${cx + 64} 436 C${cx + 64} 394 ${cx + 34} 372 ${cx} 372 C${cx - 34} 372 ${cx - 64} 394 ${cx - 64} 436 Z" fill="url(#bmFace)"/>` + hair
      + `<path d="M${cx - 40} 426 L${cx - 12} 422 M${cx + 12} 422 L${cx + 40} 426" stroke="#4b3322" stroke-width="6" stroke-linecap="round"/>
         <ellipse cx="${cx - 26}" cy="444" rx="8" ry="4" fill="#2a2f3a"/><ellipse cx="${cx + 26}" cy="444" rx="8" ry="4" fill="#2a2f3a"/>
         <path d="M${cx} 440 L${cx - 8} 478 Q${cx} 486 ${cx + 8} 478" fill="none" stroke="${SKD}" stroke-width="4" stroke-linecap="round"/>
         <path d="M${cx - 20} 510 Q${cx} 518 ${cx + 20} 510" fill="none" stroke="#8a4e3c" stroke-width="4" stroke-linecap="round"/>
         <path d="M${cx - 60} 470 C${cx - 50} 520 ${cx - 24} 546 ${cx} 548 C${cx + 24} 546 ${cx + 50} 520 ${cx + 60} 470 C${cx + 44} 520 ${cx - 44} 520 ${cx - 60} 470 Z" fill="${SKD}" opacity=".35"/>`;
  };

  /* ---------- FRENTE (centro x = 478) ---------- */
  const FC = 478;
  const frontArm = () => `
    ${ln('M300 654 L192 798', SKD, 96, null, ' transform="translate(8 10)"')}
    ${ln('M188 808 L352 950', SKD, 68, null, ' transform="translate(6 10)"')}
    ${ln('M300 654 L192 798', SK, 96)}
    ${ln('M188 808 L352 950', SK, 68)}
    ${ln('M306 650 L204 786', SKL, 34, .5, ' transform="translate(-14 -6)"')}
    ${ln('M196 812 L340 936', SKL, 22, .45, ' transform="translate(-10 -12)"')}
    <circle cx="186" cy="806" r="38" fill="${SK}" stroke="rgba(70,36,20,.35)" stroke-width="3"/>
    <ellipse cx="226" cy="724" rx="36" ry="62" transform="rotate(37 226 724)" ${MUS}/>
    <path d="M204 760 C214 722 238 692 262 684" fill="none" stroke="rgba(70,36,20,.4)" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="286" cy="640" rx="58" ry="60" ${MUS}/>
    <path d="M262 600 C258 640 262 668 272 690 M296 592 C300 632 300 662 292 690" fill="none" stroke="rgba(70,36,20,.4)" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="252" cy="884" rx="22" ry="62" transform="rotate(-48 252 884)" fill="${SKL}" opacity=".28"/>
    <ellipse cx="364" cy="958" rx="46" ry="34" transform="rotate(22 364 958)" fill="${SK}" stroke="rgba(70,36,20,.45)" stroke-width="3"/>
    <path d="M392 944 L410 962 M382 958 L400 978 M368 970 L384 990" stroke="rgba(70,36,20,.55)" stroke-width="3" stroke-linecap="round"/>`;
  const frontLeg = () => `
    <path d="M326 1196 C318 1250 320 1292 336 1330 C332 1370 322 1410 326 1452 C330 1500 340 1540 346 1578 L398 1578 C400 1540 404 1500 412 1460 C420 1420 426 1380 426 1340 C430 1300 440 1250 446 1196 Z" fill="url(#bmSkin)" stroke="rgba(70,36,20,.4)" stroke-width="3"/>
    <path d="M334 1206 C324 1256 332 1300 346 1328 C368 1312 380 1262 384 1206 Z" ${MUS}/>
    <path d="M388 1206 C382 1262 380 1300 388 1328 C410 1318 424 1280 440 1206 Z" ${MUS}/>
    <path d="M424 1220 C432 1262 428 1300 418 1330" fill="none" stroke="${SKL}" stroke-width="10" stroke-linecap="round" opacity=".5"/>
    <ellipse cx="386" cy="1344" rx="26" ry="22" fill="${SK}" stroke="rgba(70,36,20,.5)" stroke-width="3"/>
    <path d="M336 1372 C326 1420 336 1500 346 1570 L372 1570 C366 1500 364 1420 372 1372 Z" ${MUS}/>
    <path d="M376 1380 C372 1440 380 1510 392 1570 L402 1570 C402 1510 410 1440 418 1384 C406 1372 388 1370 376 1380 Z" ${MUS}/>`;
  const frontTorso = () => `
    <path d="M440 588 C410 598 340 608 306 630 C296 700 318 790 354 860 C366 890 372 915 376 940 L580 940 C584 915 590 890 602 860 C638 790 660 700 650 630 C616 608 546 598 516 588 Z" fill="url(#bmSkin)" stroke="rgba(70,36,20,.4)" stroke-width="3"/>
    <path d="M440 590 C420 606 380 620 330 640 C388 626 430 614 478 616 C526 614 568 626 626 640 C576 620 536 606 516 590 Z" fill="${SKD}" opacity=".55"/>
    ${both(FC, `<path d="M474 642 C440 628 372 630 330 652 C318 700 340 738 380 750 C430 758 468 742 474 716 Z" ${MUS}/>
       <path d="M342 724 C384 760 444 762 474 724" fill="none" stroke="rgba(60,30,18,.5)" stroke-width="4" stroke-linecap="round"/>
       <path d="M378 770 C394 802 412 850 420 928 L386 928 C378 880 372 820 378 770 Z" ${MUS}/>
       <path d="M366 742 L396 756 M364 770 L394 782 M368 798 L396 806" stroke="rgba(60,30,18,.45)" stroke-width="3.5" stroke-linecap="round"/>
       <rect x="426" y="760" width="48" height="46" rx="14" ${MUS}/>
       <rect x="426" y="814" width="48" height="46" rx="14" ${MUS}/>
       <rect x="428" y="868" width="46" height="46" rx="14" ${MUS}/>`)}
    <path d="M478 642 L478 736 M478 756 L478 932" stroke="rgba(60,30,18,.45)" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M430 926 C450 938 466 944 478 946 C490 944 506 938 526 926" fill="none" stroke="rgba(60,30,18,.4)" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="478" cy="884" rx="5" ry="4" fill="${SKX}" opacity=".7"/>`;

  const front = () => defs()
    + both(FC, frontLeg()) + both(FC, shoe(306))
    + frontTorso() + head(FC - 6, true)
    + both(FC, frontArm()) + shorts(FC);

  /* ---------- COSTAS (centro x = 462) ---------- */
  const BC = 462;
  const backArm = () => `
    ${ln('M284 658 L166 800', SKD, 96, null, ' transform="translate(8 10)"')}
    ${ln('M162 810 L330 952', SKD, 68, null, ' transform="translate(6 10)"')}
    ${ln('M284 658 L166 800', SK, 96)}
    ${ln('M162 810 L330 952', SK, 68)}
    ${ln('M290 654 L186 786', SKL, 30, .45, ' transform="translate(-12 -8)"')}
    <circle cx="160" cy="808" r="38" fill="${SK}" stroke="rgba(70,36,20,.35)" stroke-width="3"/>
    <ellipse cx="214" cy="724" rx="36" ry="64" transform="rotate(37 214 724)" ${MUS}/>
    <path d="M190 760 C206 744 220 700 246 690 M228 770 C240 746 246 716 262 700" fill="none" stroke="rgba(70,36,20,.45)" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="270" cy="650" rx="56" ry="58" ${MUS}/>
    <ellipse cx="346" cy="962" rx="46" ry="34" transform="rotate(22 346 962)" fill="${SK}" stroke="rgba(70,36,20,.45)" stroke-width="3"/>
    <path d="M374 948 L392 966 M364 962 L382 982" stroke="rgba(70,36,20,.55)" stroke-width="3" stroke-linecap="round"/>`;
  const backLeg = () => `
    <path d="M320 1196 C312 1250 316 1292 330 1330 C326 1372 316 1410 322 1452 C328 1500 338 1540 342 1578 L396 1578 C398 1540 402 1500 408 1460 C416 1420 422 1380 422 1340 C426 1300 434 1250 440 1196 Z" fill="url(#bmSkin)" stroke="rgba(70,36,20,.4)" stroke-width="3"/>
    <path d="M326 1206 C318 1256 326 1300 340 1330 C372 1318 386 1262 386 1206 Z" ${MUS}/>
    <path d="M390 1206 C388 1262 390 1300 404 1326 C418 1300 430 1260 438 1206 Z" ${MUS}/>
    <path d="M388 1210 L390 1330" stroke="rgba(60,30,18,.45)" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M338 1356 C318 1410 330 1470 352 1500 C376 1470 388 1414 368 1356 C356 1346 346 1346 338 1356 Z" ${MUS}/>
    <path d="M374 1366 C372 1420 380 1470 398 1496 C412 1460 414 1410 402 1368 C392 1360 382 1360 374 1366 Z" ${MUS}/>
    <path d="M352 1504 C350 1530 352 1556 356 1576 M392 1500 C394 1530 394 1556 392 1576" fill="none" stroke="rgba(60,30,18,.4)" stroke-width="3" stroke-linecap="round"/>`;
  const backTorso = () => `
    <path d="M424 590 C380 604 320 612 286 636 C268 706 302 792 340 862 C352 892 356 916 358 940 L566 940 C568 916 572 892 584 862 C622 792 656 706 638 636 C604 612 544 604 500 590 Z" fill="url(#bmSkin)" stroke="rgba(70,36,20,.4)" stroke-width="3"/>
    <path d="M462 592 C430 606 380 622 330 642 C380 704 430 742 462 802 C494 742 544 704 594 642 C544 622 494 606 462 592 Z" ${MUS}/>
    ${both(BC, `<ellipse cx="380" cy="700" rx="40" ry="26" transform="rotate(-8 380 700)" ${MUS}/>
       <path d="M350 716 C346 786 362 856 404 906 C428 884 452 844 458 800 C440 780 412 762 382 724 Z" ${MUS}/>
       <path d="M418 820 C418 860 424 900 436 932 L458 932 L458 826 C446 820 430 818 418 820 Z" ${MUS}/>`)}
    <path d="M462 600 L462 935" stroke="rgba(60,30,18,.5)" stroke-width="4" stroke-linecap="round"/>
    <path d="M436 940 C450 950 474 950 488 940" fill="none" stroke="rgba(60,30,18,.4)" stroke-width="4" stroke-linecap="round"/>`;
  const backGlutes = () => `<ellipse cx="${BC - 56}" cy="1040" rx="62" ry="76" fill="#1d1d21" opacity=".8"/><ellipse cx="${BC + 56}" cy="1040" rx="62" ry="76" fill="#1d1d21" opacity=".8"/><path d="M${BC} 986 L${BC} 1160" stroke="#0e0e10" stroke-width="5" stroke-linecap="round"/>`;
  const back = () => defs()
    + both(BC, backLeg()) + both(BC, shoe(296))
    + backTorso() + head(BC, false)
    + both(BC, backArm()) + shorts(BC) + backGlutes();

  /* ---------- marcadores (nomes, linhas pontilhadas, bolas amarelas) ---------- */
  // side: L/R; line: y da linha pontilhada; dot: [x, y] da bola; g: grupo do banco de exercícios
  const MARKS = {
    front: [
      { g: 'Ombros', label: 'Ombros', side: 'L', line: 622, dot: [298, 601] },
      { g: 'Peito', label: 'Peito', side: 'L', line: 740, dot: [408, 681] },
      { g: 'Antebraço', label: 'Antebraços', side: 'L', line: 857, dot: [250, 852] },
      { g: 'Oblíquos', label: 'Oblíquos', side: 'L', line: 982, dot: [389, 868] },
      { g: 'Quadríceps', label: 'Quadríceps', side: 'L', line: 1131, dot: [372, 1262] },
      { g: 'Cardio', label: 'Cardio', side: 'R', line: 500, dot: [675, 466], heart: true },
      { g: 'Bíceps', label: 'Bíceps', side: 'R', line: 720, dot: [690, 717] },
      { g: 'Abdômen', label: 'Abdômen', side: 'R', line: 840, dot: [507, 816] },
      { g: 'Adutores', label: 'Adutores', side: 'R', line: 1240, dot: [524, 1262] }
    ],
    back: [
      { g: 'Trapézio', label: 'Trapézio e Pescoço', side: 'L', line: 585, dot: [449, 581] },
      { g: 'Tríceps', label: 'Tríceps', side: 'L', line: 720, dot: [210, 720] },
      { g: 'Abdutores', label: 'Abdutores', side: 'L', line: 948, dot: [347, 947] },
      { g: 'Posterior', label: 'Posteriores', side: 'L', line: 1184, dot: [372, 1270] },
      { g: 'Panturrilha', label: 'Panturrilhas', side: 'L', line: 1439, dot: [368, 1437] },
      { g: 'Cardio', label: 'Cardio', side: 'R', line: 500, dot: [679, 466], heart: true },
      { g: 'Costas', label: 'Dorsais', side: 'R', line: 720, dot: [555, 717] },
      { g: 'Lombar', label: 'Lombar', side: 'R', line: 972, dot: [488, 873] },
      { g: 'Glúteos', label: 'Glúteos', side: 'R', line: 1088, dot: [523, 1020] }
    ]
  };

  window.DFBody = { front: front, back: back, MARKS: MARKS, VIEW: [0, 320, 924, 1500] };
})();
