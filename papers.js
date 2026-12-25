// 논문 데이터. 새 논문은 { ... } 블록 하나를 복사해 맨 위에 추가하면 표에 자동으로 나타납니다.
// 아래첨자는 <sub>2</sub>, 위첨자는 <sup>-1</sup> 로 씁니다.
// details 의 항목 이름은 자유롭게 바꾸거나 더해도 됩니다.
const PAPERS = [
  {
    title: "A highly utilized and practical lithium-sulfur positive electrode enabled in all-solid-state batteries",
    authors: "A. Cronk et al. (Y. S. Meng)",
    journal: "Nature Communications",
    year: 2026,
    volume: "17, 3298",
    doi: "10.1038/s41467-026-69750-0",
    type: "연구 논문",
    keywords: ["전고체전지", "Li-S", "황화물 전해질", "양극 복합체", "볼밀링", "anode-free"],
    summary: [
      "S·LPSCl·탄소를 한 번에 고에너지 볼밀링(500 rpm, 1 h)하면 황 표면에 이온전도성 Li<sub>3</sub>PS<sub>4+n</sub> 계면상이 생겨, 25 °C 첫 방전에서 약 1500 mAh g<sub>S</sub><sup>-1</sup>를 냈다.",
      "마이크론 크기 황은 C/2에서 500사이클 후 81%를 유지했고(서브마이크론 61%), 11 mAh cm<sup>-2</sup> 고로딩 셀도 140사이클 후 86.8%를 유지했다."
    ],
    details: [
      ["조성비", "<b>S (또는 Li<sub>2</sub>S) : LPSCl : 아세틸렌 블랙 = 30 : 50 : 20 wt%</b><br>건식 전극은 여기에 PTFE 1 wt% 혼합"],
      ["Cathode", "황 또는 Li<sub>2</sub>S 복합체. 황은 400 rpm에서 10 h(마이크론), 24 h(서브마이크론) 사전 분쇄"],
      ["Anode", "Li-In (Li<sub>1</sub>In, Li<sub>0.5</sub>In), Li<sub>2</sub>Si, Si (99.9 wt%)<br>anode-free층은 카본 블랙 : Ag : PVDF = 69.75 : 23.25 : 7"],
      ["Electrolyte", "Li<sub>6</sub>PS<sub>5</sub>Cl (LPSCl), 분리막층과 catholyte에 모두 사용<br>파우치셀용 막은 LPSCl : 아크릴레이트 바인더 = 98 : 2 wt%"],
      ["Method", "1단계 유성 볼밀링: 500 rpm, 1 h, 시료 : 볼 = 1 : 30 (무게비)<br>LPSCl catholyte 사전 분쇄: 400 rpm, 2 h"],
      ["셀 조건", "펠릿셀: 75 MPa, 25 °C, Li<sub>1</sub>In||S는 1–3 V (vs. Li/Li<sup>+</sup>)<br>Li<sub>2</sub>S||anode-free 파우치셀: 10 MPa, <b>60 °C</b>, 1–3.4 V, 첫 사이클 1077 mAh g<sup>-1</sup>, 초기 쿨롱 효율 83%"],
      ["분석", "XRD, Raman, S K-edge XANES, TGA, EIS, cryo-TEM, cryo-FIB/SEM, operando 압력 측정, FEM"]
    ]
  },
  {
    title: "Recent advances in rechargeable battery materials: a chemist's perspective",
    authors: "M. R. Palacín",
    journal: "Chemical Society Reviews",
    year: 2009,
    volume: "38, 2565–2575",
    doi: "10.1039/b820555h",
    type: "리뷰",
    keywords: ["기초", "이차전지", "리튬이온전지", "전극 소재", "전해질", "삽입·합금·전환 반응"],
    summary: [
      "이차전지 소재를 화학 관점에서 정리한 튜토리얼 리뷰. 삽입 반응은 가역성이 좋지만 용량이 제한되고, 합금·전환 반응은 용량이 큰 대신 부피 변화나 전압 이력이 상용화를 막는다.",
      "무기 고체전해질은 당시까지 높은 이온전도도와 전기화학적 안정성을 함께 만족한 물질이 없었고, 전극과의 계면이 핵심 과제로 꼽힌다."
    ],
    details: [
      ["조성비", "해당 없음 (리뷰 논문으로, 직접 제조한 전극이 없음)"],
      ["Cathode", "LiCoO<sub>2</sub> 약 150, LiMn<sub>2</sub>O<sub>4</sub> 120, LiFePO<sub>4</sub> 160 mAh g<sup>-1</sup> (3.4 V)<br>LiNi<sub>1/3</sub>Mn<sub>1/3</sub>Co<sub>1/3</sub>O<sub>2</sub> 200 mAh g<sup>-1</sup> 이상"],
      ["Anode", "흑연 372 mAh g<sup>-1</sup> (LiC<sub>6</sub>), Li<sub>4</sub>Ti<sub>5</sub>O<sub>12</sub> 150 mAh g<sup>-1</sup> (1.55 V)<br>Si 4.2 Ah g<sup>-1</sup>, Li 금속 3860 mAh g<sup>-1</sup>"],
      ["Electrolyte", "액체: LiPF<sub>6</sub> + EC + 선형 카보네이트 (DMC, DEC, EMC)<br>고분자: PEO계, 상온 10<sup>-5</sup>–10<sup>-4</sup> S cm<sup>-1</sup><br>무기 고체: Li<sub>7</sub>La<sub>3</sub>Zr<sub>2</sub>O<sub>12</sub> 5×10<sup>-4</sup>, Li<sub>2</sub>S-P<sub>2</sub>S<sub>5</sub> 10<sup>-3</sup>, LiPON 10<sup>-6</sup> S cm<sup>-1</sup>"],
      ["Method", "문헌 리뷰. 반응 메커니즘(삽입, 합금, 전환)과 전해질 종류별로 비교"],
      ["참고", "최초 상용 리튬이온전지(1991): LiCoO<sub>2</sub> | LiPF<sub>6</sub> in PC + DEC | 코크스<br>Ni-MH, 레독스 흐름 전지, Mg 전지도 다룸"]
    ]
  }
];
