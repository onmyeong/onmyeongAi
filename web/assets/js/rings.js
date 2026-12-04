/*
 * 온명 — 반지 디자인 카탈로그 & 추천 엔진
 * ------------------------------------------------------------------
 * 캔바 "딸깍" 문서의 4가지 추천 계열을 뼈대로 삼았습니다.
 *   거친 · 강인한 / 유기적 · 유연한 / 심플한 / 개성있는
 *
 * 리포트가 고정된 한 가지 디자인만 보여주던 것을 바꿔서,
 *  · 일주의 오행 + 행운 키워드 + 캔바 원문(어울리는 반지 디자인)을 함께 읽고
 *  · 20종 모델에 점수를 매겨 상위 디자인을 추천하며
 *  · 무드/금속/두께 취향 필터와 "다시 추천받기"로 매번 다른 조합을 냅니다.
 */
(function (global) {
  'use strict';

  var ONM = global.ONMYEONG = global.ONMYEONG || {};
  var CONFIG = ONM.CONFIG;

  /* ────────────────────────── 계열 정의 ────────────────────────── */

  var FAMILIES = {
    rugged: {
      key: 'rugged', label: '거친 · 강인한',
      desc: '각진 실루엣과 깊이 있는 텍스처로 단단한 중심을 드러내는 계열입니다.'
    },
    organic: {
      key: 'organic', label: '유기적 · 유연한',
      desc: '흐르는 곡선과 자연스러운 표면으로 부드러운 힘을 표현하는 계열입니다.'
    },
    minimal: {
      key: 'minimal', label: '심플한',
      desc: '군더더기 없는 선과 비율만으로 존재감을 만드는 계열입니다.'
    },
    signature: {
      key: 'signature', label: '개성있는',
      desc: '비대칭과 포인트 디테일로 자신만의 분위기를 드러내는 계열입니다.'
    }
  };

  /* ────────────────────────── 모델 카탈로그 ──────────────────────────
   * profile   : 단면 형태 flat | round | dshape | knife | wave | facet | step
   * texture   : polish(유광) | diamond(다이아 텍스쳐) | sandbar(사포바) | fine(고운 무광) | soft(은은한 무광)
   * setting   : none | bezel(베젤) | prong(프롱) | flush(플러시)
   * width     : [최소, 기본, 최대] mm — 반지의 "높이"(손가락을 감싸는 폭)
   * thickness : [최소, 기본, 최대] mm — 반지의 "두께"
   * elements  : 잘 맞는 오행
   * moods     : 데일리 | 시그니처 | 커플 | 선물
   */
  var MODELS = [
    // ── 거친 · 강인한 ─────────────────────────────────────────────
    { id: 'rugged-baseline', name: '너럭', family: 'rugged', profile: 'flat', texture: 'diamond', setting: 'none',
      width: [3, 5, 9], thickness: [1.6, 2.4, 4.0], wave: 0.12, twist: 0, taper: 0, facets: 0,
      elements: ['토', '금'], moods: ['시그니처', '데일리'],
      tags: ['신념', '책임', '인내', '확고함', '안정', '우직'],
      desc: '거친 바위 표면을 그대로 옮긴 듯한 텍스처. 장식을 덜어낸 대신 표면 자체가 존재감이 됩니다.' },
    { id: 'rugged-forge', name: '모루', family: 'rugged', profile: 'step', texture: 'diamond', setting: 'none',
      width: [3.5, 5.5, 10], thickness: [1.8, 2.6, 4.2], wave: 0.2, twist: 0, taper: 0.1, facets: 0,
      elements: ['금', '토'], moods: ['시그니처'],
      tags: ['결단', '강인', '개척', '추진력', '용기', '리더십'],
      desc: '잘게 깎아 낸 면이 층마다 빛을 튕겨 냅니다. 두드릴수록 단단해지는 금속의 성질을 형태로 남겼습니다.' },
    { id: 'rugged-fortress', name: '고을', family: 'rugged', profile: 'step', texture: 'fine', setting: 'bezel',
      width: [4, 6, 10], thickness: [2.0, 2.8, 4.5], wave: 0, twist: 0, taper: 0, facets: 6,
      elements: ['토', '금'], moods: ['시그니처', '선물'],
      tags: ['원칙', '의리', '책임감', '신의', '버팀목', '강직'],
      desc: '층을 이룬 각진 실루엣에 원석을 낮게 앉힌 구조. 지켜내는 성향을 그대로 담았습니다.' },
    { id: 'rugged-root', name: '온달', family: 'rugged', profile: 'wave', texture: 'sandbar', setting: 'none',
      width: [3, 4.5, 8], thickness: [1.6, 2.2, 3.6], wave: 0.35, twist: 0.15, taper: 0.1, facets: 0,
      elements: ['목', '토'], moods: ['데일리', '시그니처'],
      tags: ['성장', '끈기', '꾸준함', '성실', '기반', '축적'],
      desc: '땅을 움켜쥔 뿌리의 결을 새긴 밴드. 시간이 쌓일수록 깊어지는 인상을 목표로 했습니다.' },
    { id: 'rugged-edge', name: '도리', family: 'rugged', profile: 'knife', texture: 'sandbar', setting: 'none',
      width: [2.5, 4, 7], thickness: [1.4, 2.0, 3.4], wave: 0, twist: 0, taper: 0.25, facets: 0,
      elements: ['금'], moods: ['데일리', '시그니처'],
      tags: ['냉철', '분석', '판단', '예리', '집중', '전략'],
      desc: '한쪽으로 날을 세운 나이프 엣지. 곧은 선이 손등 위에서 또렷한 인상을 만듭니다.' },

    // ── 유기적 · 유연한 ────────────────────────────────────────────
    { id: 'organic-stream', name: '여명', family: 'organic', profile: 'round', texture: 'polish', setting: 'none',
      width: [2.5, 4, 7], thickness: [1.2, 1.8, 3.0], wave: 0.3, twist: 0.1, taper: 0.15, facets: 0,
      elements: ['수', '목'], moods: ['데일리', '커플'],
      tags: ['유연함', '지혜', '포용', '흐름', '조화', '통찰'],
      desc: '물결이 지나간 자리처럼 완만하게 흐르는 밴드. 손가락에 편안하게 감기는 착용감이 특징입니다.' },
    { id: 'organic-sprout', name: '모시', family: 'organic', profile: 'wave', texture: 'soft', setting: 'bezel',
      width: [2.5, 4, 7], thickness: [1.2, 1.8, 3.0], wave: 0.45, twist: 0.2, taper: 0.2, facets: 0,
      elements: ['목', '수'], moods: ['데일리', '선물'],
      tags: ['성장', '가능성', '변화', '기회', '순수', '적응력'],
      desc: '막 돋아난 잎의 곡선을 따라 폭이 변하는 형태. 잎끝이 모이는 자리에 원석 한 알을 앉혔습니다.' },
    { id: 'organic-tide', name: '밀물', family: 'organic', profile: 'round', texture: 'diamond', setting: 'none',
      width: [3, 5, 9], thickness: [1.4, 2.2, 3.6], wave: 0.5, twist: 0, taper: 0, facets: 0,
      elements: ['수', '토'], moods: ['시그니처'],
      tags: ['포용', '여유', '평온', '공감', '순환', '깊이'],
      desc: '밀물과 썰물처럼 일렁이는 면을 다이아 텍스쳐로 깎아 냈습니다. 각도에 따라 빛이 다르게 맺힙니다.' },
    { id: 'organic-breeze', name: '산들', family: 'organic', profile: 'dshape', texture: 'sandbar', setting: 'none',
      width: [2, 3, 5.5], thickness: [1.0, 1.5, 2.6], wave: 0.2, twist: 0.05, taper: 0.1, facets: 0,
      elements: ['목', '화'], moods: ['데일리', '커플'],
      tags: ['다정', '배려', '온기', '섬세', '친화력', '소통'],
      desc: '가늘고 부드러운 D형 밴드. 매일 끼고도 부담 없는 두께로 설계했습니다.' },
    { id: 'organic-embrace', name: '아름', family: 'organic', profile: 'wave', texture: 'polish', setting: 'bezel',
      width: [3, 4.5, 8], thickness: [1.4, 2.0, 3.2], wave: 0.4, twist: 0.3, taper: 0.15, facets: 0,
      elements: ['토', '수'], moods: ['선물', '커플'],
      tags: ['화합', '사랑', '인연', '신뢰', '조화', '포용'],
      desc: '두 줄기가 서로를 감싸며 만나는 지점에 원석을 앉혔습니다. 관계를 상징하는 구조입니다.' },

    // ── 심플한 ────────────────────────────────────────────────────
    { id: 'minimal-line', name: '수선', family: 'minimal', profile: 'flat', texture: 'polish', setting: 'none',
      width: [1.5, 2.5, 5], thickness: [0.9, 1.4, 2.4], wave: 0, twist: 0, taper: 0, facets: 0,
      elements: ['금', '수'], moods: ['데일리', '커플'],
      tags: ['절제', '정돈', '완성', '균형', '단정', '품격'],
      desc: '덜어낼 것이 없는 평면 밴드. 비율과 마감만으로 완성도를 증명하는 기본형입니다.' },
    { id: 'minimal-still', name: '달무리', family: 'minimal', profile: 'dshape', texture: 'soft', setting: 'none',
      width: [2, 3.5, 6], thickness: [1.1, 1.7, 2.8], wave: 0, twist: 0, taper: 0, facets: 0,
      elements: ['토', '금'], moods: ['데일리'],
      tags: ['차분', '안정', '신중', '내실', '꾸준함', '집중'],
      desc: '빛을 살짝만 머금는 은은한 무광의 D형 밴드. 조용한 무드가 오래 질리지 않습니다.' },
    { id: 'minimal-depth', name: '백함', family: 'minimal', profile: 'step', texture: 'fine', setting: 'none',
      width: [2.5, 4, 7], thickness: [1.2, 1.9, 3.2], wave: 0, twist: 0, taper: 0, facets: 0,
      elements: ['수', '금'], moods: ['데일리', '시그니처'],
      tags: ['통찰', '깊이', '지혜', '성찰', '집중', '정밀'],
      desc: '한 단 낮춘 면이 만드는 그림자 선. 장식 없이 두께감만으로 깊이를 만듭니다.' },
    { id: 'minimal-vow', name: '언약', family: 'minimal', profile: 'round', texture: 'polish', setting: 'flush',
      width: [2, 3, 5], thickness: [1.1, 1.6, 2.6], wave: 0, twist: 0, taper: 0, facets: 0,
      elements: ['금', '토'], moods: ['커플', '선물'],
      tags: ['약속', '신뢰', '신의', '성실', '책임', '지속성'],
      desc: '둥근 밴드에 원석을 표면과 같은 높이로 묻은 형태. 걸림 없이 매일 착용할 수 있습니다.' },
    { id: 'minimal-clarity', name: '오름', family: 'minimal', profile: 'knife', texture: 'polish', setting: 'none',
      width: [1.8, 2.8, 5], thickness: [1.0, 1.5, 2.4], wave: 0, twist: 0, taper: 0.2, facets: 0,
      elements: ['금', '화'], moods: ['데일리', '선물'],
      tags: ['맑음', '완벽', '예리', '정교', '감각', '고결'],
      desc: '가운데로 얇게 선 능선이 빛을 한 줄로 모읍니다. 정교한 세공이 그대로 드러나는 형태입니다.' },

    // ── 개성있는 ──────────────────────────────────────────────────
    { id: 'signature-flare', name: '홍운', family: 'signature', profile: 'facet', texture: 'polish', setting: 'prong',
      width: [3, 5, 9], thickness: [1.4, 2.2, 3.6], wave: 0.15, twist: 0.25, taper: 0.2, facets: 12,
      elements: ['화', '목'], moods: ['시그니처'],
      tags: ['열정', '강렬', '개성', '표현', '창조성', '존재감'],
      desc: '불꽃이 솟아오르듯 면이 꺾이는 컷팅. 빛을 여러 방향으로 흩어 강한 인상을 남깁니다.' },
    { id: 'signature-orbit', name: '두름', family: 'signature', profile: 'round', texture: 'polish', setting: 'bezel',
      width: [3, 4.5, 8], thickness: [1.4, 2.0, 3.4], wave: 0.25, twist: 0.6, taper: 0.1, facets: 0,
      elements: ['수', '금'], moods: ['시그니처', '선물'],
      tags: ['변화', '기회', '수완', '재능', '순발', '자유'],
      desc: '한 바퀴 비틀리며 돌아가는 밴드 위에 원석이 궤도처럼 얹힙니다. 각도마다 다른 얼굴을 보여줍니다.' },
    { id: 'signature-fragment', name: '유수', family: 'signature', profile: 'facet', texture: 'diamond', setting: 'bezel',
      width: [3.5, 5.5, 10], thickness: [1.6, 2.4, 4.0], wave: 0.3, twist: 0, taper: 0, facets: 9,
      elements: ['토', '금'], moods: ['시그니처'],
      tags: ['독창성', '영감', '감각', '전문성', '완성', '독특'],
      desc: '결정이 깨진 단면처럼 불규칙한 면을 이어 붙였습니다. 같은 각도가 두 번 나오지 않는 구조입니다.' },
    { id: 'signature-halo', name: '빛무리', family: 'signature', profile: 'step', texture: 'fine', setting: 'prong',
      width: [4, 6, 11], thickness: [1.6, 2.4, 4.0], wave: 0, twist: 0, taper: 0, facets: 8,
      elements: ['화', '토'], moods: ['시그니처', '선물'],
      tags: ['명예', '품격', '리더십', '위엄', '포부', '중용'],
      desc: '원석 둘레를 넓은 단이 감싸 빛을 되비춥니다. 손 위에서 가장 먼저 눈에 들어오는 디자인입니다.' },
    { id: 'signature-duet', name: '청담', family: 'signature', profile: 'wave', texture: 'soft', setting: 'bezel',
      width: [3, 4.5, 8], thickness: [1.4, 2.0, 3.4], wave: 0.55, twist: 0.4, taper: 0.25, facets: 0,
      elements: ['목', '화'], moods: ['커플', '시그니처'],
      tags: ['화합', '교류', '소통', '다재', '인연', '표현력'],
      desc: '굵기가 다른 두 선이 엇갈리며 하나로 만나는 구조. 커플링으로 짝을 맞출 때 특히 잘 어울립니다.' },

    /* ── 온명이 실제로 만들어 온 디자인 ───────────────────────────
     * 사장님이 보내주신 실물 사진을 보고 옮긴 것들입니다. */
    { id: 'onm-pedestal', name: '정연', family: 'signature', profile: 'step', texture: 'polish', setting: 'prong',
      width: [4.5, 6.5, 9], thickness: [1.8, 2.5, 3.4], wave: 0, twist: 0, taper: 0.06, facets: 0,
      elements: ['금', '토'], moods: ['시그니처', '선물'],
      tags: ['신념', '책임', '확고함', '품격', '중심', '안정'],
      preset: { stoneSize: 6.0, stoneShape: 'round', stoneHeight: -0.2 },
      desc: '넓은 판 가운데를 거울처럼 올리고 양 옆은 무광으로 눌러, 한 줄 광이 손등 위를 지나갑니다. ' +
        '한쪽 어깨를 한 단 낮춰 그 자리에 원석을 발로 물어 올렸습니다.' },

    { id: 'onm-ridge', name: '산마루', family: 'rugged', profile: 'facet', texture: 'diamond', setting: 'none',
      width: [3.5, 5.5, 9], thickness: [1.8, 2.6, 4.0], wave: 0.18, twist: 0, taper: 0, facets: 9, sweep: 0.8,
      elements: ['토', '금'], moods: ['커플', '시그니처'],
      tags: ['인내', '우직', '강인', '개척', '자연스러운 질감', '단단함'],
      preset: { oxidize: true, organic: 0.45 },
      desc: '겉면을 불규칙하게 깎아 낸 뒤 유화로 골을 까맣게 눌렀습니다. 솟은 자리만 빛을 받아 ' +
        '산등성이처럼 능선이 드러납니다. 둘이 나란히 끼면 같은 산의 앞뒤가 됩니다.' },

    { id: 'onm-comb', name: '가온', family: 'minimal', profile: 'round', texture: 'sandbar', setting: 'flush',
      width: [2, 3, 4.5], thickness: [1.2, 1.6, 2.4], wave: 0, twist: 0, taper: 0, facets: 0,
      elements: ['금', '수'], moods: ['데일리', '커플'],
      tags: ['정제', '정돈', '단정', '섬세', '차분', '꾸준함'],
      preset: { grain: 'vertical', stoneSize: 1.5 },
      desc: '가는 밴드에 세로결을 촘촘히 새겨 빗살무늬처럼 둘렀습니다. 한 자리에만 작은 알을 ' +
        '표면과 같은 높이로 묻어, 매일 껴도 걸리는 데가 없습니다.' },

    { id: 'onm-vine', name: '넝쿨', family: 'organic', profile: 'wave', texture: 'polish', setting: 'seat',
      width: [3, 4.5, 7], thickness: [1.6, 2.2, 3.2], wave: 0.3, twist: 0, taper: 0.08, facets: 0,
      elements: ['목', '수'], moods: ['데일리', '선물'],
      tags: ['유연', '조화', '자연에서 영감', '포용', '섬세', '감성'],
      preset: { organic: 0.55, stoneShape: 'oval', stoneSize: 6.0, stoneHeight: -0.3 },
      desc: '녹아 흐르다 굳은 듯한 밴드가 원석을 넝쿨처럼 감아 옵니다. 길쭉한 오벌 캐보션을 ' +
        '자리를 파고 심어 넣어, 돌이 금속 안에 잠긴 것처럼 앉습니다.' },

    { id: 'onm-sweep', name: '너울', family: 'rugged', profile: 'flat', texture: 'polish', setting: 'none',
      width: [3, 5, 9], thickness: [1.6, 2.4, 4.0], wave: 0.1, twist: 0, taper: 0, facets: 0, sweep: 1,
      elements: ['수', '금'], moods: ['시그니처', '데일리'],
      tags: ['자연스러운 질감', '유연', '변화', '흐름', '개척', '단단함'],
      desc: '날을 비스듬히 뉘어 넓은 면을 한 방향으로 쓸어 깎았습니다. 면마다 빛을 받는 각이 달라 ' +
        '손을 움직일 때마다 물결에 비친 비늘처럼 반짝이는 자리가 옮겨 다닙니다.' },

    { id: 'onm-signet', name: '인장', family: 'minimal', profile: 'signet', texture: 'polish', setting: 'none',
      width: [2.5, 3.2, 5], thickness: [1.4, 1.8, 2.6], wave: 0, twist: 0, taper: 0, facets: 0,
      elements: ['토', '금'], moods: ['시그니처', '선물'],
      tags: ['신념', '책임', '확고함', '품격', '중심', '이름'],
      preset: { plateSize: 1 },
      desc: '뒤쪽은 가는 밴드로 가볍게 지나가다가, 손등 쪽에서 어깨선이 비스듬히 솟아 평평한 판으로 자연스럽게 이어집니다. ' +
        '그 판에 이름 첫 글자나 문양을 새겨 도장처럼 씁니다.' },

    /* ── 레퍼런스를 보고 새로 옮긴 디자인 ───────────────────────────
     * band 는 그 디자인만 가지는 겉면 무늬입니다. 손님이 고르는 값이 아니라
     * "이 디자인은 원래 이렇게 생겼다"에 해당하는 값이라 모델에만 둡니다. */
    { id: 'onm-bark', name: '솔', family: 'rugged', profile: 'dshape', texture: 'fine', setting: 'none',
      width: [3, 5.5, 9], thickness: [1.6, 2.4, 3.6], wave: 0, twist: 0, taper: 0, facets: 0, band: 'bark',
      elements: ['목', '토'], moods: ['커플', '시그니처'],
      tags: ['인내', '꾸준함', '우직', '자연에서 영감', '단단함', '성실'],
      desc: '겉면 전체에 세로 결을 촘촘히 쳐 냈습니다. 골마다 깊이가 조금씩 달라 나무껍질처럼 ' +
        '손맛이 남고, 빛을 받으면 결을 따라 가는 선들이 한꺼번에 일어섭니다.' },

    { id: 'onm-rope', name: '우바', family: 'organic', profile: 'round', texture: 'polish', setting: 'none',
      width: [2.5, 4, 6.5], thickness: [1.8, 2.6, 3.6], wave: 0, twist: 0, taper: 0, facets: 0, band: 'rope',
      elements: ['목', '화'], moods: ['커플', '데일리'],
      tags: ['인연', '유연', '조화', '엮임', '따뜻함', '포용'],
      desc: '두 가닥을 비스듬히 꼬아 감아 올린 밴드입니다. 가닥 사이 골이 깊어 손가락에 걸리는 ' +
        '느낌이 또렷하고, 둘이 같이 끼면 같은 방향으로 감긴 한 쌍이 됩니다.' },

    { id: 'onm-bead', name: '돌코롬', family: 'organic', profile: 'round', texture: 'polish', setting: 'none',
      width: [2.5, 3.6, 5], thickness: [1.8, 2.6, 3.4], wave: 0, twist: 0, taper: 0, facets: 0, band: 'bead',
      elements: ['수', '토'], moods: ['데일리', '선물'],
      tags: ['다정', '동글동글', '편안', '감성', '부드러움', '일상'],
      desc: '동글동글한 알을 줄줄이 이어 붙인 밴드입니다. 알과 알 사이가 잘록해 빛이 알마다 ' +
        '따로 맺히고, 가늘게 만들어도 존재감이 남습니다.' },

    { id: 'onm-ripple', name: '윤슬', family: 'organic', profile: 'dshape', texture: 'polish', setting: 'none',
      width: [2, 3, 4.5], thickness: [1.4, 2.0, 2.8], wave: 0, twist: 0, taper: 0, facets: 0, band: 'wavy',
      elements: ['수', '목'], moods: ['데일리', '커플'],
      tags: ['유연', '흐름', '변화', '자연에서 영감', '섬세', '차분'],
      desc: '띠 자체가 옆으로 굽이치며 한 바퀴를 돌아갑니다. 폭은 일정한데 길이 휘어 있어 ' +
        '가늘어도 심심하지 않고, 다른 반지와 겹쳐 껴도 선이 예쁘게 맞물립니다.' },

    { id: 'onm-eternity', name: '별무리', family: 'signature', profile: 'round', texture: 'polish', setting: 'flush',
      width: [2.2, 3, 4.2], thickness: [1.6, 2.2, 3.0], wave: 0, twist: 0, taper: 0, facets: 0,
      elements: ['금', '수'], moods: ['시그니처', '선물'],
      tags: ['화려', '품격', '빛', '기념', '섬세', '특별함'],
      preset: { stoneType: 'moissanite', stone: null, stoneSize: 2.0, stoneCount: 8, stoneHeight: -0.15 },
      desc: '둘레를 따라 알을 고르게 묻어 한 바퀴를 채웠습니다. 표면과 같은 높이로 앉히는 매립 ' +
        '세팅이라 걸리는 데가 없고, 어느 각도로 돌려도 빛나는 자리가 끊기지 않습니다. ' +
        '알 개수는 스튜디오에서 줄이고 늘릴 수 있습니다.' },

    /* ── 추천이 매번 달라지도록 넓혀 둔 갈래 ─────────────────────
     * 레퍼런스에서 자주 보이던 형태들을, 공방에서 실제로 만들 수 있는
     * 방식(깎기 · 두드리기 · 홈 파기 · 알 묻기)만 써서 옮긴 것들입니다. */

    // ── 거친 · 강인한 ──
    { id: 'onm-frost', name: '서리', family: 'rugged', profile: 'flat', texture: 'diamond', setting: 'none',
      width: [3, 5.5, 9], thickness: [1.6, 2.4, 3.8], wave: 0, twist: 0, taper: 0, facets: 0,
      elements: ['금', '수'], moods: ['시그니처', '데일리'],
      tags: ['정제', '차분', '단단함', '담담함', '섬세', '빛'],
      preset: { oxidize: true },
      desc: '겉면을 아주 잘게 깎아 낸 뒤 유화로 눌렀습니다. 솟은 자리만 남아 서리가 앉은 것처럼 ' +
        '잘게 반짝이고, 가라앉은 자리는 차분하게 어둡습니다.' },

    { id: 'onm-furrow', name: '고랑', family: 'rugged', profile: 'step', texture: 'fine', setting: 'none',
      width: [3, 5, 8], thickness: [1.8, 2.6, 4.0], wave: 0, twist: 0, taper: 0, facets: 0, band: 'bark',
      elements: ['토', '목'], moods: ['시그니처', '커플'],
      tags: ['인내', '꾸준함', '성실', '우직', '자연에서 영감', '중심'],
      desc: '한 단 낮춘 면 위에 세로 결을 그어 밭고랑처럼 줄을 세웠습니다. ' +
        '층과 결이 겹쳐 두께가 있어도 무겁게 보이지 않습니다.' },

    { id: 'onm-gravel', name: '자갈', family: 'rugged', profile: 'dshape', texture: 'fine', setting: 'none',
      width: [3.5, 5, 9], thickness: [1.8, 2.6, 4.0], wave: 0, twist: 0, taper: 0, facets: 0, band: 'block',
      elements: ['토', '금'], moods: ['시그니처'],
      tags: ['신념', '확고함', '담담함', '단단함', '우직', '중심'],
      desc: '망치로 두드려 면을 툭툭 끊어 냈습니다. 덩이마다 기울기가 달라 ' +
        '손을 움직일 때마다 빛을 받는 자리가 옮겨 다닙니다.' },

    { id: 'onm-anvil', name: '무쇠', family: 'rugged', profile: 'flat', texture: 'sandbar', setting: 'none',
      width: [4, 6, 10], thickness: [2, 3, 4.2], wave: 0, twist: 0, taper: 0, facets: 0,
      elements: ['금', '토'], moods: ['시그니처'],
      tags: ['결단', '강인', '책임', '단단함', '중심', '묵직함'],
      preset: { grain: 'horizontal', oxidize: true },
      desc: '두껍고 넓은 면을 가로로 쓸어 갈고 유화로 눌렀습니다. 손에 올렸을 때 ' +
        '무게가 먼저 오는 반지입니다.' },

    { id: 'onm-spine', name: '섬광', family: 'rugged', profile: 'knife', texture: 'fine', setting: 'none',
      width: [3, 4.5, 8], thickness: [1.8, 2.8, 4.0], wave: 0, twist: 0, taper: 0, facets: 0,
      band: 'bark', bandAmt: 0.7,
      elements: ['금', '목'], moods: ['시그니처', '데일리'],
      tags: ['개척', '추진력', '중심', '강인', '꾸준함', '정제'],
      desc: '가운데가 솟은 면을 따라 결을 그어 등줄기처럼 한 줄이 섭니다. ' +
        '옆에서 보면 날이 서 있고, 위에서 보면 결이 가지런합니다.' },

    { id: 'onm-hex', name: '선율', family: 'rugged', profile: 'facet', texture: 'diamond', setting: 'none',
      width: [3, 5, 8], thickness: [1.8, 2.6, 3.8], wave: 0, twist: 0, taper: 0, facets: 6,
      elements: ['금', '토'], moods: ['시그니처'],
      tags: ['결단', '확고함', '품격', '정제', '단단함', '특별함'],
      desc: '둘레를 여섯 면으로 깎아 모서리를 살렸습니다. 원이 아니라 각이라 ' +
        '손가락에서 방향이 잡히고, 빛도 여섯 자리에서 따로 옵니다.' },

    // ── 유기적 · 유연한 ──
    { id: 'onm-eddy', name: '여울', family: 'organic', profile: 'round', texture: 'polish', setting: 'none',
      width: [2.5, 4, 7], thickness: [1.6, 2.4, 3.4], wave: 0, twist: 0, taper: 0, facets: 0,
      band: 'wavy', bandAmt: 0.7,
      elements: ['수', '목'], moods: ['데일리', '커플'],
      tags: ['유연', '흐름', '변화', '차분', '섬세', '조화'],
      desc: '띠가 얕게 굽이치며 돌아갑니다. 윤슬보다 굽이가 작아 다른 반지와 겹쳐 껴도 ' +
        '선이 부딪치지 않습니다.' },

    { id: 'onm-leaf', name: '잎새', family: 'organic', profile: 'wave', texture: 'soft', setting: 'bezel',
      width: [3, 4.5, 7], thickness: [1.6, 2.2, 3.2], wave: 0.25, twist: 0, taper: 0.05, facets: 0,
      elements: ['목', '수'], moods: ['선물', '데일리'],
      tags: ['자연에서 영감', '섬세', '포용', '감성', '부드러움', '성장'],
      preset: { organic: 0.4, stoneShape: 'ovalH', stoneSize: 6.0, stoneHeight: -0.25 },
      desc: '잎사귀가 누운 것처럼 밴드가 가로로 퍼지고, 그 가운데에 오벌 원석을 ' +
        '눕혀 앉혔습니다. 손등 위에 가로로 길게 눕는 모양입니다.' },

    { id: 'onm-furrow2', name: '이랑', family: 'organic', profile: 'round', texture: 'fine', setting: 'none',
      width: [3, 4.5, 7], thickness: [1.6, 2.4, 3.4], wave: 0, twist: 0, taper: 0, facets: 0,
      band: 'bark', bandAmt: 0.6,
      elements: ['목', '토'], moods: ['데일리', '커플'],
      tags: ['꾸준함', '성실', '자연에서 영감', '편안', '일상', '차분'],
      desc: '둥근 면에 결을 얕게 그었습니다. 솔보다 골이 얕아 매일 껴도 때가 덜 타고 ' +
        '빛을 받으면 결이 은근하게 살아납니다.' },

    { id: 'onm-coil', name: '유려', family: 'organic', profile: 'round', texture: 'polish', setting: 'none',
      width: [2.5, 4, 6.5], thickness: [1.8, 2.6, 3.6], wave: 0, twist: 0, taper: 0, facets: 0, band: 'rope',
      elements: ['목', '화'], moods: ['커플', '시그니처'],
      tags: ['인연', '엮임', '따뜻함', '포용', '유연', '조화'],
      preset: { oxidize: true },
      desc: '우바와 같은 방식으로 꼬되, 유화로 골을 눌러 가닥이 더 또렷하게 갈립니다. ' +
        '빛이 가닥 위에만 얹혀 선이 살아납니다.' },

    { id: 'onm-spring', name: '백옥', family: 'organic', profile: 'wave', texture: 'polish', setting: 'none',
      width: [2.5, 3.6, 5.5], thickness: [1.6, 2.4, 3.2], wave: 0.2, twist: 0, taper: 0, facets: 0,
      band: 'bead', bandAmt: 0.8,
      elements: ['수', '목'], moods: ['데일리', '선물'],
      tags: ['다정', '동글동글', '편안', '감성', '부드러움', '일상'],
      desc: '물방울이 줄줄이 맺힌 것처럼 알이 이어집니다. 돌코롬보다 알이 얕아 ' +
        '가늘게 만들어도 도드라지지 않습니다.' },

    { id: 'onm-swirl', name: '휘돌', family: 'organic', profile: 'dshape', texture: 'polish', setting: 'none',
      width: [3, 4.5, 7], thickness: [1.6, 2.4, 3.4], wave: 0, twist: 0.6, taper: 0, facets: 0,
      elements: ['수', '화'], moods: ['시그니처', '커플'],
      tags: ['변화', '흐름', '유연', '개척', '감성', '특별함'],
      desc: '겉면을 따라 나선 홈이 비스듬히 감겨 올라갑니다. 꼬아 만든 것이 아니라 ' +
        '통으로 깎아 낸 홈이라 안쪽은 매끈합니다.' },

    // ── 심플 ──
    { id: 'onm-plain', name: '청아', family: 'minimal', profile: 'flat', texture: 'fine', setting: 'none',
      width: [1.8, 2.6, 4], thickness: [1.0, 1.4, 2.2], wave: 0, twist: 0, taper: 0, facets: 0,
      elements: ['금', '토'], moods: ['데일리', '커플'],
      tags: ['정제', '단정', '담담함', '차분', '일상', '편안'],
      desc: '아무것도 얹지 않은 가는 민자 밴드입니다. 처음 끼는 반지로도, ' +
        '다른 반지 옆에 겹쳐 끼는 반지로도 무난합니다.' },

    { id: 'onm-oneline', name: '연리', family: 'minimal', profile: 'flat', texture: 'polish', setting: 'none',
      width: [2.5, 3.5, 5], thickness: [1.4, 1.8, 2.6], wave: 0, twist: 0, taper: 0, facets: 0,
      elements: ['화', '수'], moods: ['커플', '선물'],
      tags: ['약속', '기념', '단정', '정제', '중심', '특별함'],
      preset: { epoxy: '홍', epoxyCoverage: 'full', epoxyLines: 1 },
      desc: '가는 홈을 한 바퀴 파고 그 안에 색을 채워 굳혔습니다. 표면과 같은 높이로 ' +
        '깎아 내 단차가 없고, 색은 상담에서 바꾸실 수 있습니다.' },

    { id: 'onm-parting', name: '기와', family: 'minimal', profile: 'twin', texture: 'polish', setting: 'none',
      width: [3.5, 5, 8], thickness: [1.8, 2.6, 3.6], wave: 0, twist: 0, taper: 0, facets: 0,
      elements: ['금', '수'], moods: ['데일리', '커플'],
      tags: ['정돈', '단정', '균형', '정제', '차분', '중심'],
      desc: '가운데를 깊게 파 두 가닥이 나란히 가는 것처럼 보입니다. 바닥을 얇게 남겨 ' +
        '통으로 이어 두었기 때문에 눌려도 벌어지지 않습니다.' },

    { id: 'onm-calm', name: '고요', family: 'minimal', profile: 'dshape', texture: 'soft', setting: 'none',
      width: [2, 3, 4.5], thickness: [1.4, 1.9, 2.6], wave: 0, twist: 0, taper: 0, facets: 0,
      elements: ['수', '토'], moods: ['데일리'],
      tags: ['차분', '담담함', '편안', '단정', '일상', '정제'],
      desc: '안쪽은 평평하고 바깥은 둥근 면에 빛을 아주 낮게 눌렀습니다. ' +
        '반사가 적어 손이 조용해 보입니다.' },

    { id: 'onm-flatline', name: '단아', family: 'minimal', profile: 'flat', texture: 'polish', setting: 'none',
      width: [3, 5, 9], thickness: [1.4, 2.0, 3.0], wave: 0, twist: 0, taper: 0, facets: 0,
      elements: ['금', '토'], moods: ['시그니처', '커플'],
      tags: ['정돈', '단정', '품격', '중심', '확고함', '균형'],
      desc: '넓은 면을 그대로 거울처럼 올렸습니다. 아무 무늬가 없어서 오히려 ' +
        '손등 위에서 한 줄 광이 길게 지나갑니다.' },

    { id: 'onm-ticks', name: '여운', family: 'minimal', profile: 'flat', texture: 'fine', setting: 'none',
      width: [2, 3, 4.5], thickness: [1.4, 1.8, 2.6], wave: 0, twist: 0, taper: 0, facets: 0,
      band: 'bark', bandAmt: 0.5,
      elements: ['금', '목'], moods: ['데일리', '커플'],
      tags: ['정제', '정돈', '섬세', '꾸준함', '단정', '일상'],
      desc: '가는 면에 아주 얕은 눈금을 촘촘히 새겼습니다. 멀리서는 무광처럼 보이고 ' +
        '가까이서 보면 줄이 세어집니다.' },

    // ── 개성있는 ──
    { id: 'onm-facet12', name: '열두면', family: 'signature', profile: 'facet', texture: 'polish', setting: 'none',
      width: [2.5, 4, 6.5], thickness: [1.6, 2.4, 3.4], wave: 0, twist: 0, taper: 0, facets: 12,
      elements: ['금', '화'], moods: ['시그니처', '선물'],
      tags: ['화려', '빛', '품격', '정제', '특별함', '섬세'],
      desc: '둘레를 열두 면으로 잘게 깎았습니다. 각이 촘촘해 돌릴 때마다 ' +
        '빛나는 자리가 이어 달리듯 옮겨 갑니다.' },

    { id: 'onm-vee', name: '이음', family: 'signature', profile: 'dshape', texture: 'polish', setting: 'none',
      width: [2.5, 4, 6], thickness: [1.6, 2.2, 3.0], wave: 0, twist: 0, taper: 0, facets: 0, band: 'chevron',
      elements: ['화', '목'], moods: ['커플', '선물'],
      tags: ['인연', '약속', '기념', '특별함', '다정', '중심'],
      desc: '손등 쪽에서 띠가 한 점으로 꺾여 V자가 됩니다. 꺾인 자리에 다른 반지를 ' +
        '맞물려 끼면 두 개가 한 줄로 이어집니다.' },

    { id: 'onm-meet', name: '섶', family: 'signature', profile: 'flat', texture: 'fine', setting: 'none',
      width: [3, 4.5, 7], thickness: [1.8, 2.4, 3.2], wave: 0, twist: 0, taper: 0, facets: 0,
      band: 'chevron', bandAmt: 0.7,
      elements: ['토', '화'], moods: ['커플'],
      tags: ['인연', '약속', '엮임', '따뜻함', '기념', '조화'],
      desc: '이음보다 완만하게 꺾이는 넓은 면입니다. 둘이 반대 방향으로 끼면 ' +
        '꺾인 선이 서로를 향합니다.' },

    { id: 'onm-seed', name: '호롱', family: 'signature', profile: 'round', texture: 'polish', setting: 'bezel',
      width: [2.5, 3.6, 5], thickness: [1.8, 2.6, 3.4], wave: 0, twist: 0, taper: 0, facets: 0,
      elements: ['목', '토'], moods: ['선물', '시그니처'],
      tags: ['성장', '감성', '섬세', '특별함', '다정', '기념'],
      preset: { stoneShape: 'oval', stoneSize: 6.0, stoneHeight: -0.2 },
      desc: '가는 밴드 위에 오벌 원석 하나를 세로로 세워 테두리로 감쌌습니다. ' +
        '손가락을 따라 길쭉하게 앉아 손이 가늘어 보입니다.' },

    { id: 'onm-three', name: '세알', family: 'signature', profile: 'round', texture: 'polish', setting: 'flush',
      width: [2.5, 3.5, 5], thickness: [1.6, 2.2, 3.0], wave: 0, twist: 0, taper: 0, facets: 0,
      elements: ['금', '수'], moods: ['선물', '데일리'],
      tags: ['빛', '기념', '섬세', '특별함', '다정', '정제'],
      preset: { stoneType: 'moissanite', stone: null, stoneSize: 1.5, stoneCount: 3, stoneHeight: -0.1 },
      desc: '작은 알 셋을 표면과 같은 높이로 묻었습니다. 별무리보다 알이 적어 ' +
        '값도 가볍고, 어디에 껴도 과하지 않습니다.' },

    { id: 'onm-twinrail', name: '툇마루', family: 'signature', profile: 'twin', texture: 'fine', setting: 'none',
      width: [4, 6, 9], thickness: [2.0, 2.8, 3.8], wave: 0, twist: 0, taper: 0, facets: 0,
      elements: ['금', '토'], moods: ['시그니처', '커플'],
      tags: ['균형', '중심', '확고함', '품격', '특별함', '정돈'],
      preset: { oxidize: true },
      desc: '두 가닥 사이 골을 유화로 눌러 까맣게 남겼습니다. 은색 두 줄이 ' +
        '검은 선을 사이에 두고 나란히 갑니다.' },

    /* ── 원석을 앉히고 어깨를 꾸민 갈래 ─────────────────────────
     * 사장님이 캔바 "추가 디자인"에 모아 주신 반지들입니다.
     * 공통점이 하나였습니다 — 가운데에 카보숑을 베젤로 물리고,
     * 그 양옆 어깨에만 무늬를 넣습니다. 밴드를 한 바퀴 두르는 것이 아니라
     * 앞모습에서만 보이는 장식이라, 손등 쪽이 또렷하고 손바닥 쪽은 매끈합니다. */

    { id: 'onm-shoulder-tick', name: '대청', family: 'signature', profile: 'dshape', texture: 'polish', setting: 'bezel',
      width: [3.5, 5, 8], thickness: [2.0, 2.8, 3.8], wave: 0, twist: 0, taper: 0.1, facets: 0,
      shoulder: 'tick',
      elements: ['금', '수'], moods: ['시그니처', '선물'],
      tags: ['정제', '섬세', '품격', '중심', '단정', '특별함'],
      preset: { stoneShape: 'round', stoneSize: 6.0, stoneHeight: 0.2 },
      desc: '가운데에 카보숑을 테두리로 물리고, 그 양옆 어깨에만 잔 눈금을 촘촘히 그었습니다. ' +
        '손등 쪽은 결이 또렷하고 손바닥 쪽은 매끈해서 낄 때 걸리는 데가 없습니다.' },

    { id: 'onm-shoulder-line', name: '버들', family: 'signature', profile: 'flat', texture: 'polish', setting: 'bezel',
      width: [4, 5.5, 8], thickness: [2.0, 2.8, 3.8], wave: 0, twist: 0, taper: 0.08, facets: 0,
      shoulder: 'line',
      elements: ['토', '금'], moods: ['시그니처', '데일리'],
      tags: ['정돈', '균형', '단정', '품격', '확고함', '중심'],
      preset: { stoneShape: 'round', stoneSize: 6.0, stoneHeight: 0.2 },
      desc: '어깨를 따라 가는 줄 두 개가 원석 쪽으로 나란히 달려옵니다. ' +
        '선이 시선을 가운데로 모아 주어 원석이 실제보다 커 보입니다.' },

    { id: 'onm-shoulder-notch', name: '갈피', family: 'signature', profile: 'flat', texture: 'polish', setting: 'bezel',
      width: [4, 5.5, 8], thickness: [2.0, 2.8, 4.0], wave: 0, twist: 0, taper: 0.05, facets: 0,
      shoulder: 'notch',
      elements: ['금', '화'], moods: ['시그니처'],
      tags: ['결단', '확고함', '품격', '정제', '특별함', '중심'],
      preset: { stoneShape: 'round', stoneSize: 6.0, stoneHeight: 0.2 },
      desc: '원석 양옆을 각지게 한 번씩 끊어 냈습니다. 그 한 줄이 그림자를 만들어 ' +
        '원석이 어깨 위에 얹힌 것처럼 또렷하게 떠오릅니다.' },

    { id: 'onm-shoulder-split', name: '두물', family: 'organic', profile: 'round', texture: 'polish', setting: 'bezel',
      width: [3.5, 5, 7.5], thickness: [2.0, 2.8, 3.8], wave: 0, twist: 0, taper: 0.12, facets: 0,
      shoulder: 'split',
      elements: ['수', '목'], moods: ['선물', '데일리'],
      tags: ['유연', '조화', '감성', '섬세', '포용', '부드러움'],
      preset: { stoneShape: 'round', stoneSize: 6.0, stoneHeight: 0.2 },
      desc: '어깨가 두 갈래로 갈라졌다가 원석 앞에서 다시 하나로 모입니다. ' +
        '두 물줄기가 만나는 자리에 돌이 놓인 모양입니다.' },

    { id: 'onm-shoulder-oval', name: '뜨락', family: 'signature', profile: 'dshape', texture: 'polish', setting: 'bezel',
      width: [4, 5.5, 8], thickness: [2.0, 2.8, 3.8], wave: 0, twist: 0, taper: 0.1, facets: 0,
      shoulder: 'tick',
      elements: ['수', '토'], moods: ['시그니처', '선물'],
      tags: ['차분', '품격', '중심', '섬세', '담담함', '특별함'],
      preset: { stoneShape: 'oval', stoneSize: 6.0, stoneHeight: 0.15 },
      desc: '길쭉한 오벌 카보숑을 세로로 세워 물렸습니다. 어깨의 잔 눈금이 ' +
        '돌을 향해 모여들어, 작은 못에 비친 하늘처럼 가운데가 깊어 보입니다.' },

    { id: 'onm-wave-stone', name: '물비늘', family: 'organic', profile: 'flat', texture: 'polish', setting: 'bezel',
      width: [4.5, 6.5, 9], thickness: [2.0, 2.8, 4.0], wave: 0, twist: 0, taper: 0, facets: 0,
      band: 'bark', bandAmt: 0.55,
      elements: ['수', '목'], moods: ['시그니처', '선물'],
      tags: ['흐름', '유연', '자연에서 영감', '감성', '변화', '포용'],
      preset: { organic: 0.4, stoneShape: 'oval', stoneSize: 6.0, stoneHeight: -0.25 },
      desc: '넓은 밴드를 손으로 눌러 굴곡을 주고 그 위에 결을 그어 물결을 냈습니다. ' +
        '결이 원석을 감아 돌아, 돌이 물 가운데 놓인 것처럼 앉습니다.' },

    /* ── 원석 없이 형태만으로 ── */

    { id: 'onm-diagonal', name: '파랑', family: 'signature', profile: 'round', texture: 'polish', setting: 'none',
      width: [3, 4.5, 7], thickness: [1.8, 2.6, 3.6], wave: 0, twist: 0.9, taper: 0, facets: 0,
      elements: ['화', '금'], moods: ['시그니처', '커플'],
      tags: ['변화', '흐름', '개척', '특별함', '빛', '유연'],
      desc: '굵은 홈이 비스듬히 누워 한 바퀴를 감아 올라갑니다. 꼰줄보다 골이 완만해 ' +
        '손에 걸리지 않으면서도 선이 길게 흐릅니다.' },

    /* 여밈 — 손등 쪽 한가운데에 비스듬한 잎 모양 면이 자연스럽게 돋아, 띠를 한 번 비튼 것처럼 보이는 꼬임 반지 (2026.12 매장 실물).
     * cross: span = 잎 면이 걸치는 둘레(라디안, 한쪽), depth = 잎 바깥이 낮아지는 깊이(두께 대비) — 그만큼 잎이 솟아 보임,
     *        notch = 잎 선이 가장자리에 닿는 자리의 V홈 깊이(반폭 대비), notchW = 그 홈의 둘레 폭(라디안)
     * 무광 버전은 잎 면만 무광(crossMatte) + 가운데 별 조각, 유광 버전은 전체 유광입니다. */
    { id: 'onm-yeomim', name: '여밈', family: 'signature', profile: 'dshape', texture: 'polish', setting: 'none',
      width: [2, 3, 4.5], thickness: [1.6, 2.0, 3.0], wave: 0, twist: 0, taper: 0, facets: 0,
      cross: { span: 1.35, depth: 0.24, notch: 0.16, notchW: 0.07 }, crossMatte: true,
      preset: { stars: '0_2.5' },
      elements: ['목', '금'], moods: ['커플', '데일리'],
      tags: ['인연', '조화', '섬세', '정돈', '감성', '특별함'],
      desc: '손등 쪽 한가운데에 비스듬한 잎 모양 면이 자연스럽게 돋아 올라, 띠를 한 번 비튼 듯한 선이 생깁니다. ' +
        '잎 면만 곱게 무광으로 누르고 가운데 별을 하나 새겨, 유광 띠 사이에서 앞면이 은은하게 떠오릅니다.' },

    { id: 'onm-yeomim-polish', name: '여밈 유광', family: 'signature', profile: 'dshape', texture: 'polish', setting: 'none',
      width: [2, 3, 4.5], thickness: [1.6, 2.0, 3.0], wave: 0, twist: 0, taper: 0, facets: 0,
      cross: { span: 1.35, depth: 0.24, notch: 0.16, notchW: 0.07 },
      elements: ['목', '금'], moods: ['커플', '선물'],
      tags: ['인연', '조화', '빛', '정돈', '감성', '특별함'],
      desc: '여밈의 돋은 잎 면까지 거울처럼 광을 올린 버전입니다. 비튼 선을 따라 빛이 꺾여 ' +
        '선이 한층 또렷하게 살아납니다.' },

    // ── 레퍼런스 추가분 (2026.10) ─────────────────────────────────
    { id: 'onm-hollow', name: '우묵', family: 'minimal', profile: 'valley', texture: 'soft', setting: 'none',
      width: [3.5, 5, 7], thickness: [1.6, 2.2, 3.0], wave: 0, twist: 0, taper: 0, facets: 0,
      elements: ['수', '금'], moods: ['커플', '데일리'],
      tags: ['차분', '포용', '깊이', '정돈', '인연', '섬세'],
      desc: '둥근 밴드 한가운데를 넓고 얕게 파 내 골이 한 바퀴 흐릅니다. 양 어깨만 빛을 받고 ' +
        '골 안은 은은하게 가라앉아, 같은 은인데도 두 겹처럼 보입니다.' },

    { id: 'onm-hammer', name: '몽돌', family: 'rugged', profile: 'flat', texture: 'fine', setting: 'none',
      width: [2, 5, 8], thickness: [1.6, 2.2, 3.2], wave: 0, twist: 0, taper: 0, facets: 0,
      band: 'hammer', bandAmt: 1.2, hammerCell: 3.0,
      elements: ['금', '토'], moods: ['커플', '시그니처'],
      tags: ['강인', '결단', '우직', '개척', '끈기', '강직'],
      desc: '망치로 한 면씩 두드려 큼직한 면을 불규칙하게 남겼습니다. 면마다 기울기가 달라 ' +
        '손을 움직일 때마다 다른 자리가 빛을 받습니다. 가는 쪽과 넓은 쪽을 짝으로 맞추기 좋습니다.' },

    { id: 'onm-flow', name: '물목', family: 'organic', profile: 'dshape', texture: 'polish', setting: 'none',
      width: [3, 4.5, 7], thickness: [1.6, 2.2, 3.2], wave: 0.35, twist: 0, taper: 0, facets: 0,
      band: 'wavy', bandAmt: 0.28,
      elements: ['수', '목'], moods: ['커플', '선물'],
      tags: ['유연', '빛', '조화', '변화', '감성', '성장'],
      preset: { organic: 0.9 },
      desc: '녹은 은이 흐르다 굳은 듯 밴드가 굽이치고, 표면엔 손끝으로 누른 듯한 자국이 남았습니다. ' +
        '거울처럼 광을 올려 굴곡마다 빛이 길게 흘러내립니다. 같은 모양이 둘로 나오지 않습니다.' },

    { id: 'onm-ribbon', name: '댕기', family: 'signature', profile: 'round', texture: 'soft', setting: 'none',
      width: [3.5, 5.5, 8], thickness: [1.8, 2.6, 3.6], wave: 0.2, twist: 0, taper: 0, facets: 0,
      sweep: 4.2, sweepN: 5, sweepSlant: 0.9, sweepShape: 'fold',
      elements: ['목', '화'], moods: ['시그니처', '커플'],
      tags: ['추진력', '개척', '리더십', '개성', '감성', '성장'],
      preset: { organic: 0.5 },
      desc: '머리를 땋아 묶던 댕기처럼, 띠가 비스듬히 접히며 한 바퀴를 감아 돕니다. ' +
        '접힌 면마다 빛이 꺾여 들어 무광인데도 입체감이 큽니다. 원석 없이 형태만으로 존재감을 냅니다.' },

    { id: 'onm-molded', name: '빚음', family: 'organic', profile: 'flat', texture: 'fine', setting: 'none',
      width: [5, 6.5, 9], thickness: [1.8, 2.4, 3.4], wave: 0.25, twist: 0, taper: 0, facets: 0,
      elements: ['토', '목'], moods: ['커플', '데일리'],
      tags: ['포용', '인내', '편안', '균형', '온기', '자연스러운 질감'],
      preset: { organic: 1 },
      desc: '흙을 손으로 빚듯 왁스를 주물러 만든 넓은 밴드입니다. 가장자리가 고르지 않게 ' +
        '오르내리고, 곱게 눌러 낸 무광 덕에 손에 닿는 결이 부드럽습니다.' },

    /* ── 레퍼런스로 더한 디자인 (녹은 은 · 깎은 바위 · 뚫린 창 · 가는 물줄기) ── */
    { id: 'onm-molten', name: '녹음', family: 'organic', profile: 'dshape', texture: 'polish', setting: 'none',
      width: [4, 5.5, 7], thickness: [1.6, 2.2, 3.0], wave: 0.3, twist: 0, taper: 0, facets: 0,
      elements: ['수', '금'], moods: ['커플', '시그니처'],
      tags: ['유연', '빛', '감성', '변화', '자연스러운 질감', '특별함'],
      preset: { organic: 1, holes: 'd_o_0_0.05_7,d_o_50_-0.1_6,d_c_100_0.08_4,d_o_150_-0.05_6.5,d_o_205_0.1_5.5,d_c_255_-0.1_4,d_o_305_0.05_6' },
      desc: '은이 녹아 흘러내리다 그대로 굳은 듯한 넓은 밴드입니다. 표면 곳곳을 둥글게 떠내 ' +
        '거울처럼 광을 올리면, 움푹한 자리마다 빛이 모였다 흩어집니다. 커플로 폭만 달리 맞추기 좋습니다.' },

    { id: 'onm-cliff', name: '벼랑', family: 'rugged', profile: 'flat', texture: 'fine', setting: 'none',
      width: [4, 5.5, 8], thickness: [2.0, 2.8, 4.0], wave: 0.2, twist: 0, taper: 0, facets: 0,
      band: 'hammer', bandAmt: 1.5, hammerCell: 1.8,
      elements: ['토', '금'], moods: ['시그니처'],
      tags: ['강인', '우직', '단단함', '개척', '자연에서 영감', '끈기'],
      preset: { organic: 0.6 },
      desc: '정으로 바위를 쪼아 낸 것처럼 겉면을 잘게 깎아 냈습니다. 쪼갠 면이 저마다 다른 방향을 보고 있어 ' +
        '무광인데도 빛이 잘게 부서지고, 가장자리까지 거칠게 남겨 원석 덩어리 같은 느낌을 줍니다.' },

    { id: 'onm-window', name: '들숨', family: 'signature', profile: 'round', texture: 'soft', setting: 'none',
      width: [7, 9, 12], thickness: [1.3, 1.7, 2.6], wave: 0.15, twist: 0, taper: 0, facets: 0,
      elements: ['목', '토'], moods: ['시그니처', '선물'],
      tags: ['개성', '여유', '감성', '자유', '편안', '자연스러운 질감'],
      preset: { organic: 0.6, holes: 'h_o_-38_0.08_5.5,h_o_8_-0.1_5,h_c_48_0.08_3.5' },
      desc: '넓은 밴드에 둥근 창을 몇 개 뚫어 숨이 드나드는 듯 가볍게 만들었습니다. ' +
        '폭은 넓어도 무게가 덜하고, 창으로 손가락 살결이 비쳐 낄 때마다 모양이 달라 보입니다.' },

    { id: 'onm-brook', name: '개울', family: 'organic', profile: 'round', texture: 'polish', setting: 'none',
      width: [2, 2.8, 3.6], thickness: [1.4, 1.8, 2.4], wave: 0.4, twist: 0, taper: 0, facets: 0,
      band: 'wavy', bandAmt: 0.45,
      elements: ['수', '목'], moods: ['데일리', '커플'],
      tags: ['섬세', '유연', '흐름', '편안', '감성', '일상'],
      preset: { organic: 1 },
      desc: '가는 은줄을 손으로 구부려 이은 듯, 굵기와 결이 조금씩 일렁이며 한 바퀴를 돕니다. ' +
        '가늘어서 매일 끼기 편하고, 다른 반지와 겹쳐 껴도 잘 어울립니다.' }
  ];

  /* 뺀 디자인 — 예전에 보낸 링크(modelId=…)가 엉뚱한 첫 반지로 열리지 않도록
   * 가장 비슷한 디자인으로 넘겨 줍니다. */
  var RETIRED = {
    'onm-stud': 'onm-hammer'      // 뿔돌(피라미드) → 몽돌(망치 면). 둘 다 각진 면이 솟은 결
  };

  /* ────────────────────── 캔바 원문 → 스타일 해석 ────────────────────── */

  var LEXICON = [
    { family: 'organic', words: ['곡선', '부드러', '유려', '물결', '자연스러', '유기적', '흐르', '흐름', '감기는', '볼륨'] },
    { family: 'rugged', words: ['각진', '단단', '강인', '굳건', '묵직', '거친', '깊이 있는 텍스처', '실루엣', '든든', '견고', '구조'] },
    { family: 'minimal', words: ['절제', '심플', '군더더기', '정제', '단정', '깔끔', '비율', '과하지 않', '담백', '정돈', '균형감', '안정적'] },
    { family: 'signature', words: ['개성', '독창', '화려', '강렬', '비정형', '독특', '포인트', '컷팅', '세련된 디테일', '감각적'] }
  ];

  var TEXTURE_HINT = [
    { texture: 'diamond', words: ['해머', '질감', '텍스처', '텍스쳐', '강렬'] },
    { texture: 'soft', words: ['차분', '은은한 질감', '무광'] },
    { texture: 'polish', words: ['광택', '빛', '세련'] },
    { texture: 'fine', words: ['정제', '정돈', '단정'] },
    { texture: 'sandbar', words: ['자연에서 영감', '자연스러운 질감'] }
  ];

  /** 오행 상생: 목→화→토→금→수→목 */
  var SHENG = { 목: '화', 화: '토', 토: '금', 금: '수', 수: '목' };

  function countHits(text, words) {
    var n = 0;
    for (var i = 0; i < words.length; i++) if (text.indexOf(words[i]) !== -1) n++;
    return n;
  }

  /** 일주의 "어울리는 반지 디자인" 원문에서 계열 성향을 읽어낸다 */
  function readStyleBias(record) {
    var text = (record.ringNote || '') + ' ' + (record.keywords || '') + ' ' + (record.tagline || '');
    var bias = {}, best = null, bestN = 0;
    LEXICON.forEach(function (l) {
      var n = countHits(text, l.words);
      bias[l.family] = n;
      if (n > bestN) { bestN = n; best = l.family; }
    });
    var texture = null, tn = 0;
    TEXTURE_HINT.forEach(function (t) {
      var n = countHits(text, t.words);
      if (n > tn) { tn = n; texture = t.texture; }
    });
    return { bias: bias, leading: best, texture: texture };
  }

  /* ────────────────────────── 추천 엔진 ────────────────────────── */

  // 재현 가능한 난수 (같은 seed → 같은 결과)
  function rng(seed) {
    var s = seed >>> 0 || 1;
    return function () {
      s ^= s << 13; s >>>= 0;
      s ^= s >> 17;
      s ^= s << 5; s >>>= 0;
      return s / 4294967296;
    };
  }

  /**
   * 일주에 맞는 반지 추천
   * @param {Object} record   ONMYEONG.ILJU 레코드
   * @param {Object} opts     { seed, mood, metal, volume('slim'|'normal'|'bold'), limit }
   * @returns {Array} 추천 목록 (점수 내림차순)
   */
  function recommend(record, opts) {
    opts = opts || {};
    var limit = opts.limit || 6;
    var rand = rng(opts.seed || 1);
    var style = readStyleBias(record);
    var dayElem = record.stemInfo.elem;      // 일간 오행 — 나 자신
    var branchElem = record.branchInfo.elem; // 일지 오행 — 나의 바탕
    var luckySet = (record.lucky || []).concat((record.keywords || '').split(/[ㆍ,\/]/));
    luckySet = luckySet.map(function (s) { return String(s).trim(); }).filter(Boolean);
    var taglineSet = (record.tagline || '').split('/').map(function (s) { return s.trim(); });

    var scored = MODELS.map(function (m) {
      var score = 0;
      var reasons = [];

      // 1) 오행 궁합 (최대 34점)
      if (m.elements.indexOf(dayElem) !== -1) {
        score += 22;
        reasons.push('일간 ' + record.stem + '(' + dayElem + ')의 기운과 바로 맞물리는 형태');
      } else if (m.elements.indexOf(SHENG[dayElem]) !== -1) {
        score += 12;
        reasons.push(subjJosa('일간 ' + record.stem + '(' + dayElem + ')') + ' 살려주는 ' + SHENG[dayElem] + '의 결');
      }
      if (m.elements.indexOf(branchElem) !== -1) {
        score += 12;
        reasons.push('일지 ' + record.branch + '(' + branchElem + ')의 바탕을 받쳐주는 구조');
      }

      // 2) 캔바 원문에서 읽은 계열 성향 (최대 26점)
      var b = style.bias[m.family] || 0;
      if (b > 0) {
        score += Math.min(26, 13 * b);
        reasons.push('리포트의 "어울리는 반지 디자인"이 가리키는 ' + FAMILIES[m.family].label + ' 계열');
      }
      if (style.texture && style.texture === m.texture) {
        score += 8;
        reasons.push('원문이 언급한 질감과 같은 마감');
      }

      // 3) 행운 키워드 · 일주 키워드 겹침 (최대 24점)
      var hit = [];
      m.tags.forEach(function (t) {
        for (var i = 0; i < luckySet.length; i++) {
          if (luckySet[i] && (luckySet[i].indexOf(t) !== -1 || t.indexOf(luckySet[i]) !== -1)) {
            if (hit.indexOf(t) === -1) hit.push(t);
            break;
          }
        }
        for (var j = 0; j < taglineSet.length; j++) {
          if (taglineSet[j] && (taglineSet[j].indexOf(t) !== -1 || t.indexOf(taglineSet[j]) !== -1)) {
            if (hit.indexOf(t) === -1) hit.push(t);
            break;
          }
        }
      });
      if (hit.length) {
        score += Math.min(24, hit.length * 9);
        reasons.push('키워드 ' + hit.slice(0, 3).join('ㆍ') + ' 와 이어지는 디자인');
      }

      // 4) 사용자가 고른 무드 (최대 16점)
      if (opts.mood && opts.mood !== 'all') {
        if (m.moods.indexOf(opts.mood) !== -1) score += 16;
        else score -= 10;
      }

      // 5) 두께 취향
      if (opts.volume === 'slim' && m.thickness[1] <= 1.8) score += 8;
      if (opts.volume === 'bold' && m.thickness[1] >= 2.2) score += 8;

      // 6) 같은 일주라도 매번 다른 조합이 나오도록 하는 흔들림 (최대 26점)
      //    "다시 추천받기"를 누를 때마다 seed가 바뀌어 라인업이 달라집니다.
      score += rand() * 26;

      return { model: m, score: score, reasons: reasons };
    });

    scored.sort(function (a, b) { return b.score - a.score; });

    // 한 계열이 전부를 차지하지 않도록 계열당 최대 2개까지만 상위에 배치
    var picked = [], perFamily = {};
    scored.forEach(function (s) {
      if (picked.length >= limit) return;
      var f = s.model.family;
      perFamily[f] = perFamily[f] || 0;
      if (perFamily[f] < 2) { perFamily[f]++; picked.push(s); }
    });
    scored.forEach(function (s) {
      if (picked.length >= limit) return;
      if (picked.indexOf(s) === -1) picked.push(s);
    });

  /* 받침에 따라 "이/가"를 고릅니다. 괄호로 끝나는 말은 마지막 한글까지 거슬러 봅니다. */
  function subjJosa(word) {
    var t = String(word);
    for (var k = t.length - 1; k >= 0; k--) {
      var ch = t.charCodeAt(k);
      if (ch >= 0xac00 && ch <= 0xd7a3) return t + (((ch - 0xac00) % 28) ? '이' : '가');
    }
    return t + '가';
  }

  /* ── 이 반지가 "어떻게 생겼는지" 한 조각으로 ──
   * 추천 이유가 오행 이야기만 반복하면 세 장이 다 같은 말이 됩니다.
   * 그 반지에만 있는 생김새를 앞에 붙여 서로 다르게 읽히도록 합니다. */
  var FORM_PROFILE = {
    flat: '납작하게 편 면', round: '통통하게 둥근 옆선',
    dshape: '안은 평평하고 밖은 둥근 옆선', knife: '가운데가 날처럼 솟은 옆선',
    wave: '물결치는 옆선', facet: '각을 세워 깎은 둘레',
    step: '한 단 낮춘 층', signet: '손등 쪽만 부푼 도장 판',
    twin: '가운데가 갈린 두 줄', valley: '가운데를 우묵하게 파 낸 골'
  };
  var FORM_BAND = {
    bark: '세로로 촘촘한 결', rope: '비스듬히 꼬인 가닥',
    bead: '줄줄이 이어진 동그란 알', block: '망치로 끊어 낸 덩이',
    wavy: '옆으로 굽이치는 띠', chevron: '앞에서 한 점으로 꺾이는 V',
    hammer: '망치로 두드려 남긴 큼직한 면'
  };
  var FORM_TEXTURE = {
    polish: '거울처럼 올린 광', diamond: '서리처럼 잘게 반짝이는 면',
    sandbar: '한 방향으로 쓸어 간 사포결', fine: '곱게 눌러 둔 무광',
    soft: '아주 낮게 가라앉힌 빛'
  };

  function formPhrase(m) {
    var bits = [];
    if (m.band && FORM_BAND[m.band]) bits.push(FORM_BAND[m.band]);
    else if (m.twist > 0) bits.push('나선으로 감긴 홈');
    else if (m.facets > 0) bits.push(m.facets + '면으로 깎은 둘레');
    else if (FORM_PROFILE[m.profile]) bits.push(FORM_PROFILE[m.profile]);
    if (FORM_TEXTURE[m.texture]) bits.push(FORM_TEXTURE[m.texture]);
    if (!bits.length) return '';
    return bits.join('에 ');
  }

    var top = picked[0] ? picked[0].score : 1;
    return picked.map(function (s, i) {
      return {
        model: s.model,
        family: FAMILIES[s.model.family],
        rank: i + 1,
        fit: Math.max(58, Math.min(99, Math.round(60 + (s.score / top) * 38))),
        /* 생김새 한 조각 + 사주에서 온 까닭 하나. 앞이 달라야 세 장이 달리 읽힙니다. */
        reason: [formPhrase(s.model)].concat(s.reasons.slice(0, 1))
          .filter(Boolean).join(' — ') || '온명이 제안하는 기본 밸런스 디자인',
        spec: defaultSpec(s.model, record, opts)
      };
    });
  }

  /** 모델 + 일주로 스튜디오에 넘길 기본 사양을 만든다 */
  function defaultSpec(model, record, opts) {
    opts = opts || {};
    var w = model.width[1], t = model.thickness[1];
    if (opts.volume === 'slim') { w = (model.width[0] + w) / 2; t = (model.thickness[0] + t) / 2; }
    if (opts.volume === 'bold') { w = (model.width[2] + w) / 2; t = (model.thickness[2] + t) / 2; }
    var stone = (record && record.stones && record.stones[0]) ? record.stones[0][0] : null;

    /* 디자인이 정해 둔 고정 방식에 맞춰 원석 종류를 고릅니다.
     *   테두리로 감싸는 자리 → 일주의 추천 원석(캐보션)
     *   발로 물거나 묻는 자리 → 모이사나이트 2.0mm
     * 천연석 캐보션은 감싸는 방식으로만 물릴 수 있어서 이렇게 나눕니다. */
    var stoneType = 'none';
    if (model.setting === 'flush') stoneType = 'moissanite';
    else if (model.setting && model.setting !== 'none' && stone) stoneType = 'natural';

    var base = {
      modelId: model.id,
      modelName: model.name,
      family: model.family,
      profile: model.profile,
      texture: model.texture,
      // 디자인이 정해 둔 물림 방식을 먼저 쓰고, 그 원석에 안 되는 방식이면 가능한 것으로 바꿉니다
      setting: stoneType === 'none' ? 'none'
        : (settingsFor(stoneType).indexOf(model.setting) !== -1 ? model.setting : settingsFor(stoneType)[0]),
      width: round1(w),
      thickness: round1(t),
      size: 13,
      metal: opts.metal || 'silver925',
      grain: 'vertical',      // 사포바를 골랐을 때 줄 방향
      plateSize: 1,           // 인장 판 크기 (0.5~1.8)
      backThickness: 0,       // 0 = 앞뒤 같은 두께. 값을 주면 손바닥 쪽이 그만큼 얇아집니다
      comfort: 0,             // 내경 굴림 (0 = 안쪽 평평 ~ 1 = 가장 깊게). 호수는 그대로입니다
      organic: 0,             // 왁스를 손으로 깎았을 때의 불규칙한 굴곡 (0~1)
      sculpt: '',             // 손으로 민 두께 자국 (아래 SCULPT 참고)
      sculptW: '',            // 손으로 민 폭 자국 (예전 방식 — 양쪽 가장자리가 함께 움직임)
      relief: '',             // 살 붙이기 · 깎기 (둘레 48 × 폭 8 격자, 짚은 자리만 오르내림)
      sculptWa: '',           // 폭 — 한쪽 가장자리만 밀어낸 자국
      sculptWb: '',           // 폭 — 반대쪽 가장자리
      engrave: '',            // 도안 새기기 (둘레 48 × 폭 8 격자)
      stoneAt: '',            // 돌을 놓은 자리들 (도, 쉼표로 구분)
      stars: '',              // 별 조각을 새긴 자리들 ('각도_크기', 쉼표로 구분)
      starSize: 3,            // 새로 놓을 별 조각의 지름 (mm)
      holes: '',              // 구멍 · 움푹 파기 ('종류_모양_각도_폭위치_크기', 쉼표로 구분)
      holeShape: 'oval',      // 새로 놓을 구멍 모양 (circle 원형 · oval 타원)
      holeSize: 4,            // 새로 놓을 구멍의 긴 지름 (mm)
      draw: '',               // 검정 브러쉬로 그린 선들 (아래 DRAW 참고)
      drawSize: 0.8,          // 브러쉬 굵기 (mm)
      matte: '',              // 부분 무광으로 칠한 자리 (예전 방식 — 둘레만, 폭 전체)
      matteMap: '',           // 부분 무광 — 짚은 자리만 (둘레 48 × 폭 8 격자)
      stoneHeight: 0,         // 돌을 얼마나 올리고 내릴지 (mm)
      stoneAngle: 0,          // 돌을 반지 둘레 어디에 앉힐지 (도). 0 = 손등 쪽 한가운데
      stoneCount: 1,          // 돌 개수. 2개 이상이면 둘레에 고르게 나눠 앉힙니다
      epoxyLines: 1,          // 색을 채울 홈 줄 수 (1~3)
      plating: 'none',
      oxidize: false,         // 유화 — 도금과 같이 못 합니다
      epoxy: '',
      epoxyCoverage: 'part',
      cubicColor: '',         // 컬러큐빅 색 (상담에서 확정)
      wave: model.wave, twist: model.twist, taper: model.taper, facets: model.facets,
      sweep: model.sweep || 0,   // 비스듬히 쓸어 깎은 넓은 면 (그 디자인만 가집니다)
      stoneType: stoneType,
      stone: stoneType === 'natural' ? stone : null,
      stoneSize: stoneType === 'none' ? 0 : CONFIG.stones[stoneType].sizes[1].mm,
      stoneShape: 'round',
      engraving: '',
      reviewEvent: false,     // 리뷰 이벤트 — 각인을 무료로
      ilju: record ? record.id : null
    };

    /* 디자인이 "이건 이렇게 만들어야 그 디자인"이라고 정해 둔 값들.
     * (예: 능선은 유화를 해야 골이 살고, 넝쿨은 오벌 알이 기본입니다) */
    if (model.preset) {
      Object.keys(model.preset).forEach(function (k) { base[k] = model.preset[k]; });
      if (base.backThickness && base.backThickness > base.thickness) base.backThickness = base.thickness;
    }
    return base;
  }

  function round1(v) { return Math.round(v * 10) / 10; }

  /* ────────────────────────── 호수 · 가격 ────────────────────────── */

  /** 한국 호수 → 내경 지름(mm). 둘레 = 40.3 + (호수-1) mm 기준 */
  function sizeToInnerDiameter(size) {
    return (40.3 + (Number(size) - 1)) / Math.PI;
  }

  /**
   * 치수가 상담으로 넘겨야 할 만큼 두꺼운지
   * 이 선을 넘으면 은 사용량과 세공 난이도가 확 달라져서 자동 계산이 맞지 않습니다.
   */
  function needsConsult(spec) {
    var lim = CONFIG.price.consultAbove;
    if (!lim) return null;
    if (spec.width > lim.width) {
      return '폭 ' + lim.width + 'mm가 넘는 반지는 자동 계산으로 값이 나오지 않습니다.';
    }
    if (spec.thickness > lim.thickness) {
      return '두께 ' + lim.thickness + 'mm가 넘는 반지는 자동 계산으로 값이 나오지 않습니다.';
    }
    return null;
  }

  /**
   * 예상가 계산 (원). 최종 금액은 상담에서 확정됩니다.
   * 돌려주는 값
   *   unit / total  숫자 (상담으로 넘어가는 경우에는 null)
   *   consult       상담이 필요한 이유 (없으면 null)
   *   pending[]     값을 아직 못 매기는 항목 (예: 컬러큐빅)
   */
  /** 큰 호수 추가금 — 이 호수가 닿는 가장 높은 칸 { from, price }, 없으면 null.
   *  예전 설정(칸 하나짜리 { from, price })도 그대로 읽습니다. */
  /** 내경 굴림을 사람이 읽는 말로 — 스튜디오 · 주문서 · 사양서가 같은 말을 씁니다 */
  function comfortLabel(v) {
    var c = Math.max(0, Math.min(1, Number(v) || 0));
    if (!c) return '없음 (안쪽 평평)';
    return (c < 0.34 ? '살짝' : c < 0.67 ? '보통' : '깊게') + ' 굴림 (' + Math.round(c * 100) + '%)';
  }

  function sizeSurcharge(size) {
    var t = CONFIG && CONFIG.price && CONFIG.price.bigSize;
    if (!t) return null;
    var tiers = Array.isArray(t) ? t : [t];
    var hit = null;
    tiers.forEach(function (x) {
      if (size >= x.from && (!hit || x.from > hit.from)) hit = x;
    });
    return hit;
  }

  /* size2 — 같은 디자인을 2개 이상 주문하면서 두 번째 반지 호수가 다를 때.
   * 반지 값은 같고 큰 호수 추가금만 호수마다 달라지므로, 두 번째 반지 몫만 따로 맞춥니다.
   * (세 번째부터는 첫 번째와 같은 호수로 봅니다 — 주문서에 호수 칸이 둘뿐입니다.) */
  function estimatePrice(spec, quantity, size2) {
    var P = CONFIG.price;
    var model = MODELS.filter(function (m) { return m.id === spec.modelId; })[0];
    if (!model) return null;
    var metal = P.metals[spec.metal] || P.metals['silver925'];
    var qty = Math.max(1, Number(quantity) || 1);

    // 너무 두꺼우면 값을 매기지 않고 상담으로 넘긴다
    var consult = needsConsult(spec);
    if (consult) {
      return {
        unit: null, total: null, quantity: qty,
        consult: consult, pending: [], metalLabel: metal.label
      };
    }

    /* 값은 가장 가늘고 얇은 민자 반지(기본가)에서 시작합니다.
     * 거기에 키운 치수만큼, 그리고 디자인마다 손이 더 가는 만큼을 더합니다.
     * 옵션을 모두 빼고 치수를 줄이면 값은 기본가까지 그대로 내려갑니다. */
    // 인장 모양은 판 무게만큼 기본가가 다릅니다
    var isSignet = spec.profile === 'signet' && P.signetBase;
    var base = isSignet ? P.signetBase : P.base;
    var extraW = Math.max(0, spec.width - P.baseWidth) * P.perWidthMm;
    var extraT = Math.max(0, spec.thickness - P.baseThickness) * P.perThicknessMm;
    /* 손가락이 굵으면 둘레가 길어져 은이 더 들어갑니다.
     * 표면 텍스처나 디자인 자체에는 추가금이 없습니다. */
    var bigTier = sizeSurcharge(spec.size);
    var big = bigTier ? bigTier.price : 0;

    /* 원석 값. 물리는 공임은 원석 값에 포함돼 있어 따로 더하지 않습니다.
     * 컬러큐빅은 색과 크기를 상담에서 정하므로 값을 비워 둡니다. */
    var stoneCost = 0, pending = [];
    var kind = CONFIG.stones[spec.stoneType];
    if (kind && kind.sizes) {
      stoneCost = sizePrice(spec.stoneType, spec.stoneSize, spec.stoneShape);
      if (stoneCost == null) { pending.push(kind.label + ' 값'); stoneCost = 0; }
      stoneCost *= stoneAngles(spec).length;                     // 놓은 알 개수만큼
    }
    /* 살을 붙이면 붙인 만큼 은이 더 들어갑니다. 얼마나 붙였는지는 화면만으로
     * 무게를 잴 수 없으니, 금액은 상담에서 확정합니다. */
    if (hasAddedFlesh(spec)) pending.push('살 붙이기 중량');
    // 폭을 넓혀도 은이 더 들어갑니다 — 이것도 상담에서 무게를 보고 정합니다
    if (hasWidened(spec)) pending.push('폭 넓히기 중량');
    var setting = P.setting[spec.setting] || 0;

    /* 도금과 유화는 같이 못 하므로 둘 중 하나만 더해집니다 */
    var plating = (CONFIG.plating[spec.plating || 'none'] || {}).price || 0;
    var oxidize = spec.oxidize ? CONFIG.oxidize.price : 0;
    var epoxy = spec.epoxy ? epoxyPrice(spec) : 0;
    // 리뷰를 남겨 주시기로 하면 각인 값을 받지 않습니다
    var engrave = spec.engraving ? (spec.reviewEvent ? 0 : P.engraving) : 0;

    var body = (base + extraW + extraT + big) * metal.mult;   // 반지 자체
    var options = stoneCost + setting + plating + oxidize + epoxy + engrave;
    var one = body + options;
    var total = one * qty;
    var bigTier2 = null, big2 = 0;
    if (qty >= 2 && size2 != null && Number(size2) !== Number(spec.size)) {
      bigTier2 = sizeSurcharge(Number(size2));
      big2 = bigTier2 ? bigTier2.price : 0;
      total += (big2 - big) * metal.mult;          // 두 번째 반지의 호수 차이만큼
    }
    if (qty >= 2) total *= (1 - P.couplePairDiscount);

    return {
      unit: Math.round(one / 1000) * 1000,
      quantity: qty,
      total: Math.round(total / 1000) * 1000,
      consult: null,
      pending: pending,
      metalLabel: metal.label,
      // 값이 어떻게 나왔는지 그대로 보여 주기 위한 내역
      parts: {
        base: Math.round(base * metal.mult),
        signet: !!isSignet,
        size: Math.round((extraW + extraT) * metal.mult),
        big: Math.round(big * metal.mult),
        bigFrom: bigTier ? bigTier.from : 0,
        // 두 번째 반지가 다른 호수일 때만 값이 있습니다 (null = 첫 번째와 같음)
        size2: (bigTier2 || (size2 != null && Number(size2) !== Number(spec.size))) ? Number(size2) : null,
        big2: Math.round(big2 * metal.mult),
        bigFrom2: bigTier2 ? bigTier2.from : 0,
        stone: stoneCost,
        plating: plating,
        oxidize: oxidize,
        epoxy: epoxy,
        engraving: engrave,
        engravingFree: !!(spec.engraving && spec.reviewEvent)
      }
    };
  }

  /** 값이 어떻게 나왔는지 한 줄씩 — [이름, 금액] 목록으로 돌려줍니다 */
  function priceBreakdown(price) {
    if (!price || !price.parts || price.consult) return [];
    var q = price.parts;
    var P = CONFIG.price;
    var rows = [[q.signet
      ? '기본 — 인장 반지 (판 무게 포함)'
      : '기본 (폭 ' + P.baseWidth + 'mm · 두께 ' + P.baseThickness + 'mm 민자)', q.base]];
    if (q.size) rows.push(['치수 — 두껍고 넓어진 만큼', q.size]);
    if (q.big) rows.push(['호수 — ' + q.bigFrom + '호 이상', q.big]);
    if (q.size2 != null && q.big2 !== q.big) {
      rows.push(['두 번째 반지 호수 — ' + (q.big2 ? q.bigFrom2 + '호 이상' : q.size2 + '호, 추가금 없음'), q.big2]);
    }
    if (q.stone) rows.push(['원석', q.stone]);
    if (q.plating) rows.push(['도금', q.plating]);
    if (q.oxidize) rows.push(['유화', q.oxidize]);
    if (q.epoxy) rows.push(['색 채움', q.epoxy]);
    if (q.engraving) rows.push(['각인', q.engraving]);
    else if (q.engravingFree) rows.push(['각인 — 리뷰 이벤트로 무료', 0]);
    return rows;
  }

  /** 예상가를 화면에 그대로 쓸 수 있는 한 줄로 */
  function priceText(price, which) {
    if (!price) return '-';
    if (price.consult) return '상담 후 확정';
    var n = formatKRW(which === 'total' ? price.total : price.unit);
    if (price.pending && price.pending.length) n += ' + ' + price.pending.join(' · ') + ' (상담)';
    return n;
  }

  function formatKRW(n) {
    if (n === null || n === undefined) return '-';
    return n.toLocaleString('ko-KR') + '원';
  }

  /* ────────────────────── 2D 미리보기 (SVG) ────────────────────── */

  /* 화면에 나가는 말은 전문용어 대신 보이는 그대로 씁니다.
   * 뒤의 괄호는 공방에서 쓰는 원래 용어라, 상담할 때 서로 헷갈리지 않습니다. */
  var PROFILE_LABEL = {
    flat:   '납작한 면 (플랫)',
    round:  '둥근 면 (라운드)',
    dshape: '안쪽 평평 · 바깥 둥근 (D형)',
    knife:  '가운데가 솟은 (나이프)',
    wave:   '둘레가 물결치는 (웨이브)',
    facet:  '둘레를 각지게 깎은 (패싯)',
    step:   '층이 진 (스텝)',
    signet: '손등 쪽만 부푼 판 (인장)',
    twin:   '가운데가 갈린 두 줄 (트윈)',
    valley: '가운데가 우묵하게 파인 (오목)'
  };
  /* 겉면 마감은 실제로 만들 수 있는 다섯 가지만 둡니다. */
  var TEXTURE_LABEL = {
    diamond: '다이아 텍스쳐 — 잘게 깎아 서리처럼 반짝이는',
    sandbar: '사포바 — 결이 보이는 무광',
    fine:    '고운 무광',
    soft:    '은은한 무광',
    polish:  '유광 — 거울처럼 반짝이는'
  };
  var TEXTURE_DESC = {
    diamond: '아주 작은 면을 촘촘히 깎아 서리가 앉은 것처럼 잘게 반짝입니다. 멀리서는 고운 은빛으로 보이고, 가까이서 보면 잔 알갱이마다 빛이 맺힙니다.',
    sandbar: '사포로 한 방향으로 갈아 낸 결. 줄 방향을 세로와 가로 중에 고를 수 있습니다.',
    fine:    '아주 곱게 눌러 낸 무광. 잔기스가 잘 안 보이고 차분합니다.',
    soft:    '빛을 살짝 머금는 정도의 옅은 무광. 유광과 무광의 중간쯤입니다.',
    polish:  '거울처럼 비치게 올린 광. 가장 환하지만 잔기스도 가장 잘 보입니다.'
  };
  /* 사포바만 줄 방향을 고릅니다 */
  var GRAIN_LABEL = { vertical: '세로줄', horizontal: '가로줄' };

  /** 겉면 마감을 한 줄로 — 사포바는 줄 방향까지 붙입니다 */
  function textureLabel(spec) {
    var base = TEXTURE_LABEL[spec.texture] || spec.texture;
    if (spec.texture === 'sandbar') {
      return base + ' · ' + (GRAIN_LABEL[spec.grain] || GRAIN_LABEL.vertical);
    }
    return base;
  }
  var SETTING_LABEL = {
    none:  '원석 없이',
    bezel: '테두리로 감싸 누른 (베젤)',
    seat:  '자리를 파고 심어 넣은 (심기)',
    prong: '발로 물어 올린 (프롱)',
    flush: '표면에 묻은 매립 (우물 세팅)'
  };
  var SETTING_DESC = {
    bezel: '돌 둘레를 금속 테두리가 한 바퀴 감싸 눌러 줍니다. 가장 튼튼하고 걸림이 적습니다.',
    seat:  '돌이 앉을 자리를 파낸 뒤 그 홈에 심어 접착으로 고정합니다. 가장 낮게 앉아 손에 안 걸립니다.',
    prong: '발 네 개를 세워 돌 허리를 물어 올립니다. 돌이 높이 떠서 빛을 많이 받습니다.',
    flush: '표면에 우물을 파 돌을 넣고 둘레 금속을 밀어 덮습니다. 윗면이 반지와 거의 같은 높이입니다.'
  };
  var STONE_TYPE_LABEL = {
    none: '원석 없이', moissanite: '모이사나이트', natural: '천연석', cubic: '컬러큐빅'
  };

  /** 도금까지 반영한 실제 금속 색 */
  function metalColor(spec) {
    var plating = CONFIG.plating[spec.plating || 'none'];
    if (plating && spec.plating && spec.plating !== 'none') return plating.color;
    var metal = CONFIG.price.metals[spec.metal] || CONFIG.price.metals['silver925'];
    return metal.color;
  }

  /** 지금 사양의 원석 색 (없으면 null) */
  function stoneColorOf(spec) {
    if (spec.stoneType === 'moissanite') return CONFIG.stones.moissanite.color;
    if (spec.stoneType === 'natural' && spec.stone) return ONM.STONE_COLOR[spec.stone] || '#7a8b9c';
    if (spec.stoneType === 'cubic') {
      return CONFIG.stones.cubic.colors[spec.cubicColor] || CONFIG.stones.cubic.colors['살몬'];
    }
    return null;
  }

  /** 지금 사양의 원석 지름(mm) */
  function stoneMm(spec) {
    var kind = CONFIG.stones[spec.stoneType];
    if (!kind) return 0;
    var mm = Number(spec.stoneSize);
    if (!isNaN(mm) && mm > 0) return mm;
    return kind.mm || (kind.sizes ? kind.sizes[0].mm : 0);
  }

  /** 그 종류·그 크기의 원석 값. 값이 정해지지 않았으면 null (= 상담) */
  function sizePrice(stoneType, mm, shape) {
    var kind = CONFIG.stones[stoneType];
    if (!kind || !kind.sizes) return 0;
    // 오벌 캐보션은 6×8mm 한 규격뿐이라 값도 하나입니다
    if ((shape === 'oval' || shape === 'ovalH') && kind.ovalPrice != null) return kind.ovalPrice;
    var want = Number(mm);
    var pick = kind.sizes.filter(function (z) { return Math.abs(z.mm - want) < 0.01; })[0];
    if (!pick) pick = kind.sizes[Math.min(1, kind.sizes.length - 1)];
    return pick.price == null ? null : pick.price;
  }

  /** 손으로 손댄 흔적이 하나라도 있는가 */
  function hasSculpt(spec) {
    return !!(spec.sculpt || spec.sculptW || spec.relief || spec.sculptWa || spec.sculptWb ||
      spec.matte || spec.matteMap || spec.engrave || spec.stoneAt || spec.stars || spec.holes || spec.draw);
  }

  /** 손으로 폭을 넓힌 자리가 한 군데라도 있는가 (가장자리 따로 · 예전 양쪽 함께) */
  function hasWidened(spec) {
    return ['sculptWa', 'sculptWb', 'sculptW'].some(function (k) {
      return spec[k] && sculptRead(spec[k]).some(function (v) { return v > 0.02; });
    });
  }

  /** 살을 덧붙인 자리가 한 군데라도 있는가 (중량이 늘어 상담에서 금액을 정합니다) */
  function hasAddedFlesh(spec) {
    if (spec.relief && reliefRead(spec.relief).some(function (v) { return v > 0.02; })) return true;
    // 예전 방식으로 붙인 자국 (옛 주소)
    if (spec.sculpt && sculptRead(spec.sculpt).some(function (v) { return v > 0.02; })) return true;
    return false;
  }

  /** 색 채움 값 — 부분만 채우는지 한 바퀴 다 두르는지로 갈립니다 */
  function epoxyPrice(spec) {
    if (!spec.epoxy) return 0;
    var cov = CONFIG.epoxy.coverage[spec.epoxyCoverage || 'part'];
    var base = cov ? cov.price : CONFIG.epoxy.price;
    // 줄이 늘면 그만큼 파고 채우는 품이 늘어납니다 (두 줄째부터 절반씩)
    var lines = Math.max(1, Math.min(3, Number(spec.epoxyLines) || 1));
    return Math.round(base * (1 + (lines - 1) * 0.5) / 1000) * 1000;
  }

  /** 그 종류가 고를 수 있는 크기 목록 */
  function sizesFor(stoneType) {
    var kind = CONFIG.stones[stoneType];
    return (kind && kind.sizes) || [];
  }

  /** 이 원석에 쓸 수 있는 고정 방식 (천연석 캐보션은 감싸는 방식만) */
  function settingsFor(stoneType) {
    var kind = CONFIG.stones[stoneType];
    return (kind && kind.settings) || ['none'];
  }

  /** 원석을 사람이 읽는 한 줄로 */
  function stoneLabel(spec) {
    var n = stoneAngles(spec).length;
    if (n > 1) return stoneLabelOne(spec) + ' × ' + n + '개';
    return stoneLabelOne(spec);
  }

  function stoneLabelOne(spec) {
    if (spec.stoneType === 'moissanite') {
      return '모이사나이트 ' + stoneMm(spec).toFixed(1) + 'mm (라운드)';
    }
    if (spec.stoneType === 'natural' && spec.stone) {
      var N = CONFIG.stones.natural;
      if (spec.stoneShape === 'oval' || spec.stoneShape === 'ovalH') {
        var lay = spec.stoneShape === 'ovalH' ? '가로' : '세로';
        var a = spec.stoneShape === 'ovalH' ? N.ovalMm.h : N.ovalMm.w;
        var bq = spec.stoneShape === 'ovalH' ? N.ovalMm.w : N.ovalMm.h;
        return spec.stone + ' ' + a + '×' + bq + 'mm (오벌 캐보션 · ' + lay + ')';
      }
      return spec.stone + ' ' + stoneMm(spec).toFixed(1) + 'mm (라운드 캐보션)';
    }
    if (spec.stoneType === 'cubic') {
      return '컬러큐빅 ' + (spec.cubicColor || '색 상담') + ' ' + stoneMm(spec).toFixed(1) + 'mm';
    }
    return '원석 없이';
  }

  /** 도금과 유화는 같이 못 합니다. 둘 중 하나만 남기고 정리합니다.
   *  천연석이 물린 반지도 도금하지 않습니다. */
  function normalizeFinish(spec) {
    if (spec.oxidize && spec.plating && spec.plating !== 'none') spec.plating = 'none';
    if (spec.stoneType === 'natural' && spec.plating && spec.plating !== 'none') spec.plating = 'none';
    return spec;
  }

  /**
   * 카드용 2D 미리보기. 실제 비율(호수/폭/두께)을 반영해 그립니다.
   * 3D 스튜디오와 같은 수치를 쓰기 때문에 카드와 스튜디오가 어긋나지 않습니다.
   */
  function ringSvg(spec, opts) {
    opts = opts || {};
    var size = opts.size || 180;
    var baseColor = metalColor(spec);            // 도금까지 반영한 금속 색
    var stoneColor = stoneColorOf(spec);

    var innerD = sizeToInnerDiameter(spec.size || 13);
    var outerD = innerD + spec.thickness * 2;
    var scale = (size * 0.78) / outerD;
    var cx = size / 2, cy = size / 2;
    var rOut = outerD / 2 * scale;
    var rIn = innerD / 2 * scale;
    var uid = 'rg' + Math.random().toString(36).slice(2, 8);

    var parts = [];
    parts.push('<svg viewBox="0 0 ' + size + ' ' + size + '" width="100%" height="100%" role="img" aria-label="' +
      esc(spec.modelName || '반지') + ' 미리보기" xmlns="http://www.w3.org/2000/svg">');
    parts.push('<defs>');
    /* 마감마다 반사가 다른 만큼 전체 톤을 눌러 준다.
     *   유광    가장 환하게
     *   다이아  깎인 면이 빛을 튕겨 유광에 가깝게
     *   사포바  결 때문에 한 단계 차분하게
     *   고운/은은한 무광  가장 눌러서 */
    var TONE = { polish: 1, diamond: 0.97, sandbar: 0.9, fine: 0.84, soft: 0.88 };
    var tone = TONE[spec.texture] || 1;
    parts.push('<linearGradient id="' + uid + 'g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="' + shade(baseColor, 1.18 * tone) + '"/>' +
      '<stop offset="45%" stop-color="' + shade(baseColor, tone) + '"/>' +
      '<stop offset="100%" stop-color="' + shade(baseColor, 0.55 * tone) + '"/></linearGradient>');

    // 다이아 텍스쳐만 면이 실제로 파여 있으므로 표면을 흔들어 준다
    var rough = spec.texture === 'diamond';
    if (rough) {
      parts.push('<filter id="' + uid + 'f"><feTurbulence type="fractalNoise" baseFrequency="0.3"' +
        ' numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="1.1"/></filter>');
    }
    // 사포바는 한 방향으로만 결이 갑니다
    if (spec.texture === 'sandbar') {
      var horizontal = spec.grain === 'horizontal';
      parts.push('<pattern id="' + uid + 'p" width="' + (horizontal ? 6 : 2) + '" height="' +
        (horizontal ? 2 : 6) + '" patternUnits="userSpaceOnUse">' +
        '<rect width="' + (horizontal ? 6 : 1) + '" height="' + (horizontal ? 1 : 6) +
        '" fill="#ffffff" fill-opacity="0.12"/></pattern>');
    }
    parts.push('</defs>');

    var bandAttrs = 'fill="none" stroke="url(#' + uid + 'g)" stroke-width="' + (rOut - rIn) + '"';
    var filter = rough ? ' filter="url(#' + uid + 'f)"' : '';

    // 반지는 금속이라 절대 비쳐 보이면 안 된다.
    // 무광을 표현할 때도 투명도를 쓰지 않고 색만 눌러서 그린다.
    parts.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + ((rOut + rIn) / 2) + '" ' + bandAttrs + filter + '/>');

    // 사포바의 결을 밴드 위에 겹쳐 얹는다
    if (spec.texture === 'sandbar') {
      parts.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + ((rOut + rIn) / 2) +
        '" fill="none" stroke="url(#' + uid + 'p)" stroke-width="' + (rOut - rIn) + '"/>');
    }

    // 하이라이트 — 유광일수록 강하게
    var HL = { polish: 0.5, diamond: 0.34, sandbar: 0.2, soft: 0.16, fine: 0.11 };
    var hl = HL[spec.texture] !== undefined ? HL[spec.texture] : 0.14;
    parts.push('<path d="M ' + (cx - rOut * 0.72) + ' ' + (cy - rOut * 0.52) +
      ' A ' + rOut + ' ' + rOut + ' 0 0 1 ' + (cx + rOut * 0.3) + ' ' + (cy - rOut * 0.9) + '" ' +
      'fill="none" stroke="#ffffff" stroke-opacity="' + hl + '" stroke-width="' + Math.max(1.2, (rOut - rIn) * 0.28) + '" stroke-linecap="round"/>');

    // 패싯 / 스텝 표현
    if (spec.profile === 'facet' && spec.facets) {
      for (var i = 0; i < spec.facets; i++) {
        var a = (i / spec.facets) * Math.PI * 2;
        parts.push('<line x1="' + (cx + Math.cos(a) * rIn) + '" y1="' + (cy + Math.sin(a) * rIn) +
          '" x2="' + (cx + Math.cos(a) * rOut) + '" y2="' + (cy + Math.sin(a) * rOut) +
          '" stroke="#000" stroke-opacity="0.18" stroke-width="0.8"/>');
      }
    }
    if (spec.profile === 'step') {
      parts.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + (rIn + (rOut - rIn) * 0.62) +
        '" fill="none" stroke="#000" stroke-opacity="0.14" stroke-width="0.9"/>');
    }

    // 원석 — 모이사나이트는 각이 살아 있는 라운드 컷, 천연석은 둥근 캐보션
    if (stoneColor) {
      var mm = stoneMm(spec);
      var sr = Math.max(3.4, mm * scale / 2);
      var sy = cy - (rOut + rIn) / 2;
      var rim = shade(baseColor, 0.7);

      if (spec.stoneType === 'moissanite') {
        parts.push('<circle cx="' + cx + '" cy="' + sy + '" r="' + sr +
          '" fill="' + stoneColor + '" stroke="' + rim + '" stroke-width="0.8"/>');
        // 컷 면을 나타내는 방사선과 테이블
        for (var fi = 0; fi < 8; fi++) {
          var fa = (fi / 8) * Math.PI * 2 + Math.PI / 8;
          parts.push('<line x1="' + (cx + Math.cos(fa) * sr * 0.42) + '" y1="' + (sy + Math.sin(fa) * sr * 0.42) +
            '" x2="' + (cx + Math.cos(fa) * sr) + '" y2="' + (sy + Math.sin(fa) * sr) +
            '" stroke="#8fa3b8" stroke-opacity="0.5" stroke-width="0.6"/>');
        }
        parts.push('<circle cx="' + cx + '" cy="' + sy + '" r="' + (sr * 0.42) +
          '" fill="#ffffff" fill-opacity="0.55"/>');
      } else {
        // 캐보션 — 각 없이 매끈하게 부푼 돔
        parts.push('<circle cx="' + cx + '" cy="' + sy + '" r="' + sr +
          '" fill="' + stoneColor + '" stroke="' + rim + '" stroke-width="1.6"/>');
        parts.push('<ellipse cx="' + (cx - sr * 0.28) + '" cy="' + (sy - sr * 0.3) +
          '" rx="' + (sr * 0.3) + '" ry="' + (sr * 0.22) + '" fill="#ffffff" fill-opacity="0.42"/>');
      }

      if (spec.setting === 'prong') {
        for (var pi = 0; pi < 4; pi++) {
          var pa = (pi / 4) * Math.PI * 2 + Math.PI / 4;
          parts.push('<line x1="' + (cx + Math.cos(pa) * sr * 0.72) + '" y1="' + (sy + Math.sin(pa) * sr * 0.72) +
            '" x2="' + (cx + Math.cos(pa) * sr * 1.14) + '" y2="' + (sy + Math.sin(pa) * sr * 1.14) +
            '" stroke="' + shade(baseColor, 0.85) + '" stroke-width="1.6" stroke-linecap="round"/>');
        }
      }
    }

    // 밝은 크림 배경에서도 반지 윤곽이 또렷하게 보이도록 가는 외곽선을 더한다
    parts.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + rOut +
      '" fill="none" stroke="rgba(60,54,44,.22)" stroke-width="0.9"/>');
    parts.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + rIn +
      '" fill="none" stroke="rgba(60,54,44,.18)" stroke-width="0.9"/>');

    parts.push('</svg>');
    return parts.join('');
  }

  function shade(hex, f) {
    var n = parseInt(hex.slice(1), 16);
    var r = Math.min(255, Math.round(((n >> 16) & 255) * f));
    var g = Math.min(255, Math.round(((n >> 8) & 255) * f));
    var b = Math.min(255, Math.round((n & 255) * f));
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /** 사양을 사람이 읽는 한 줄로 */
  function describeSpec(spec) {
    var metal = CONFIG.price.metals[spec.metal] || CONFIG.price.metals['silver925'];
    var bits = [
      spec.modelName,
      metal.label,
      spec.size + '호',
      '폭 ' + spec.width + 'mm',
      '두께 ' + spec.thickness + 'mm',
      PROFILE_LABEL[spec.profile] || spec.profile,
      textureLabel(spec)
    ];
    if (spec.stoneType && spec.stoneType !== 'none') {
      bits.push(stoneLabel(spec) + ' · ' + SETTING_LABEL[spec.setting]);
    }
    if (spec.plating && spec.plating !== 'none') bits.push((CONFIG.plating[spec.plating] || {}).label);
    if (spec.oxidize) bits.push(CONFIG.oxidize.label);
    if (spec.epoxy) bits.push('색 채움 ' + ((CONFIG.epoxy.colors[spec.epoxy] || {}).label || spec.epoxy));
    if (spec.engraving) {
      bits.push('각인 "' + spec.engraving + '"' + (spec.reviewEvent ? ' (리뷰 이벤트)' : ''));
    }
    return bits.join(' / ');
  }

  /* ──────────────── 손으로 다듬은 자국 ────────────────
   * 반지를 한 바퀴 도는 동안 24 지점의 두께를 얼마나 밀고 당겼는지 담습니다.
   * 주소에 실어야 하므로 값 하나를 글자 하나로 줄여 둡니다.
   *   0~35 → '0'~'9','a'~'z' (18 이 기준, 그보다 크면 두껍게)
   */
  /* ── 도안 새기기 ──
   * 둘레 48칸 × 폭 8칸 격자에 "얼마나 깊게 팠는지"를 담습니다.
   * 0 = 안 팜, 35 = 가장 깊게. 24지점 자국과 달리 폭 방향으로도 나뉘어서
   * 반지 윗면 일부에만 무늬를 새길 수 있습니다. */
  var ENGRAVE_X = 48, ENGRAVE_Y = 8;
  var SCULPT_MAX = 35;
  var SCULPT_CHARS = '0123456789abcdefghijklmnopqrstuvwxyz';

  function engraveRead(str) {
    var n = ENGRAVE_X * ENGRAVE_Y, out = new Array(n);
    for (var i = 0; i < n; i++) {
      var c = str && str.charAt(i) ? SCULPT_CHARS.indexOf(str.charAt(i)) : 0;
      out[i] = c < 0 ? 0 : c / SCULPT_MAX;
    }
    return out;
  }

  function engraveWrite(arr) {
    var any = false, out = '';
    for (var i = 0; i < arr.length; i++) {
      var c = Math.max(0, Math.min(SCULPT_MAX, Math.round((arr[i] || 0) * SCULPT_MAX)));
      if (c > 0) any = true;
      out += SCULPT_CHARS.charAt(c);
    }
    return any ? out : '';
  }

  /* ── 별 조각 ──
   * 조각칼로 별을 새기는 마감입니다. 알을 놓는 것처럼 자리를 짚어 놓고,
   * 별마다 크기(지름 mm)를 따로 가집니다.
   * 주소에는 '각도_크기' 를 쉼표로 이어 담습니다. 예: 0_3,40_2.2
   */
  var STAR_MIN = 1.5, STAR_MAX = 6;

  function starList(spec) {
    if (!spec.stars) return [];
    return String(spec.stars).split(',').map(function (piece) {
      var bits = piece.split('_');
      var a = parseFloat(bits[0]);
      var mm = parseFloat(bits[1]);
      if (isNaN(a)) return null;
      if (isNaN(mm)) mm = 3;
      return { angle: a, size: Math.max(STAR_MIN, Math.min(STAR_MAX, mm)) };
    }).filter(Boolean).slice(0, 8);
  }

  function starWrite(list) {
    if (!list || !list.length) return '';
    return list.map(function (st) {
      return Math.round(st.angle) + '_' + (Math.round(st.size * 10) / 10);
    }).join(',');
  }

  /* ── 구멍 뚫기 · 움푹 파기 ──
   * 왁스에 구멍을 내거나(뚫기) 둥글게 파 내는(파기) 가공입니다.
   * 주소에는 '종류_모양_각도_폭위치_크기' 를 쉼표로 이어 담습니다.
   *   종류 h = 뚫기, d = 파기 · 모양 c = 원형, o = 타원 (둘레 방향으로 긴 타원)
   *   각도 = 손등 쪽 한가운데가 0도 · 폭위치 = -0.5 ~ 0.5 (0 = 가운데) · 크기 = 긴 지름 mm
   * 예: h_o_0_0_5,d_c_60_0.1_3
   */
  var HOLE_MIN = 1.5, HOLE_MAX = 9, HOLE_CAP = 12;

  function holeList(spec) {
    if (!spec.holes) return [];
    return String(spec.holes).split(',').map(function (piece) {
      var b = piece.split('_');
      if (b.length < 5) return null;
      var kind = b[0] === 'd' ? 'dent' : b[0] === 'h' ? 'pierce' : null;
      var a = parseFloat(b[2]), v = parseFloat(b[3]), mm = parseFloat(b[4]);
      if (!kind || isNaN(a)) return null;
      return {
        kind: kind,
        shape: b[1] === 'c' ? 'circle' : 'oval',
        angle: a,
        v: isNaN(v) ? 0 : Math.max(-0.45, Math.min(0.45, v)),
        size: Math.max(HOLE_MIN, Math.min(HOLE_MAX, isNaN(mm) ? 4 : mm))
      };
    }).filter(Boolean).slice(0, HOLE_CAP);
  }

  function holeWrite(list) {
    if (!list || !list.length) return '';
    return list.slice(0, HOLE_CAP).map(function (h) {
      return (h.kind === 'dent' ? 'd' : 'h') + '_' + (h.shape === 'circle' ? 'c' : 'o') + '_' +
        Math.round(h.angle) + '_' + (Math.round(h.v * 100) / 100) + '_' + (Math.round(h.size * 10) / 10);
    }).join(',');
  }

  /** 돌을 놓은 자리들(도 단위). 비어 있으면 개수대로 고르게 나눠 앉힙니다 */
  function stoneAngles(spec) {
    if (spec.stoneAt) {
      var list = String(spec.stoneAt).split(',').map(function (v) { return parseFloat(v); })
        .filter(function (v) { return !isNaN(v); });
      if (list.length) return list;
    }
    var n = Math.max(1, Math.min(8, Number(spec.stoneCount) || 1));
    var base = Number(spec.stoneAngle) || 0;
    var out = [];
    for (var i = 0; i < n; i++) out.push(base + (n > 1 ? (i / n) * 360 : 0));
    return out;
  }

  /* ── 검정 브러쉬로 그리기 ──
   * 금속을 파는 것이 아니라 겉면에 검게 칠하는 층입니다.
   * 그은 선을 점으로 담아 두었다가 반지 표면에 그대로 그려 넣습니다.
   *
   * 주소에 실어야 하므로 한 점을 세 글자로 줄입니다.
   *   앞 두 글자 = 둘레 각도 (0~1079, 1/3도 단위)
   *   뒤 한 글자 = 폭 방향 위치 (0~35)
   * 선 하나는 [굵기 한 글자][점들] 이고, 선과 선은 '-' 로 나눕니다.
   */
  var DRAW_ANG = 1080;
  var DRAW_MAX_LEN = 6000;

  function enc2(n) {
    n = Math.max(0, Math.min(1295, Math.round(n)));
    return SCULPT_CHARS.charAt(Math.floor(n / 36)) + SCULPT_CHARS.charAt(n % 36);
  }
  function dec2(str, i) {
    var a = SCULPT_CHARS.indexOf(str.charAt(i)), b = SCULPT_CHARS.indexOf(str.charAt(i + 1));
    if (a < 0 || b < 0) return -1;
    return a * 36 + b;
  }

  /** 그린 선들 → [{ width: mm, pts: [{ deg, v }] }] */
  function drawStrokes(spec) {
    if (!spec.draw) return [];
    return String(spec.draw).split('-').map(function (chunk) {
      if (chunk.length < 4) return null;
      var w = SCULPT_CHARS.indexOf(chunk.charAt(0));
      if (w < 0) w = 5;
      var pts = [];
      for (var i = 1; i + 3 <= chunk.length; i += 3) {
        var a = dec2(chunk, i);
        var c = SCULPT_CHARS.indexOf(chunk.charAt(i + 2));
        if (a < 0 || c < 0) continue;
        pts.push({ deg: (a / DRAW_ANG) * 360, v: c / 35 - 0.5 });
      }
      if (!pts.length) return null;
      return { width: 0.3 + w * 0.1, pts: pts };
    }).filter(Boolean);
  }

  function drawWrite(list) {
    if (!list || !list.length) return '';
    var out = list.map(function (st) {
      var w = Math.max(0, Math.min(35, Math.round(((st.width || 0.8) - 0.3) / 0.1)));
      var s = SCULPT_CHARS.charAt(w);
      for (var i = 0; i < st.pts.length; i++) {
        var deg = st.pts[i].deg;
        var a = Math.round((((deg % 360) + 360) % 360) / 360 * DRAW_ANG) % DRAW_ANG;
        var c = Math.max(0, Math.min(35, Math.round((st.pts[i].v + 0.5) * 35)));
        s += enc2(a) + SCULPT_CHARS.charAt(c);
      }
      return s;
    }).filter(function (s) { return s.length >= 4; }).join('-');
    return out.slice(0, DRAW_MAX_LEN);
  }

  var SCULPT_N = 24;
  var SCULPT_MID = 18;

  /** 글자열 → -1~1 숫자 배열. 비어 있으면 전부 0 */
  function sculptRead(str) {
    var out = new Array(SCULPT_N);
    for (var i = 0; i < SCULPT_N; i++) {
      var c = str && str.charAt(i) ? SCULPT_CHARS.indexOf(str.charAt(i)) : SCULPT_MID;
      if (c < 0) c = SCULPT_MID;
      out[i] = (c - SCULPT_MID) / SCULPT_MID;
    }
    return out;
  }

  /** -1~1 숫자 배열 → 글자열. 전부 0이면 빈 문자열(주소에서 빠집니다) */
  function sculptWrite(arr) {
    var any = false, out = '';
    for (var i = 0; i < SCULPT_N; i++) {
      var v = Math.max(-1, Math.min(1, arr[i] || 0));
      var c = Math.round(SCULPT_MID + v * SCULPT_MID);
      c = Math.max(0, Math.min(SCULPT_MAX, c));
      if (c !== SCULPT_MID) any = true;
      out += SCULPT_CHARS.charAt(c);
    }
    return any ? out : '';
  }

  /* ── 살 붙이기 · 깎기 격자 ──
   * 도안 격자와 같은 둘레 48 × 폭 8 칸에 -1(깎음) ~ 1(붙임)을 담습니다.
   * 한 칸 = 글자 하나, 'i'(18)가 손대지 않은 자리입니다.
   * 손대지 않은 칸이 길게 이어지면 '~' + 칸 수 한 글자로 줄여 주소를 짧게 둡니다. */
  var RELIEF_N = ENGRAVE_X * ENGRAVE_Y;

  function reliefRead(str) {
    var out = new Array(RELIEF_N), k = 0, i = 0;
    str = str || '';
    while (k < RELIEF_N && i < str.length) {
      var ch = str.charAt(i++);
      if (ch === '~') {
        var run = SCULPT_CHARS.indexOf(str.charAt(i++));
        for (var r = 0; r < run && k < RELIEF_N; r++) out[k++] = 0;
        continue;
      }
      var c = SCULPT_CHARS.indexOf(ch);
      out[k++] = c < 0 ? 0 : (c - SCULPT_MID) / SCULPT_MID;
    }
    while (k < RELIEF_N) out[k++] = 0;
    return out;
  }

  function reliefWrite(arr) {
    var raw = '', any = false;
    for (var i = 0; i < RELIEF_N; i++) {
      var v = Math.max(-1, Math.min(1, arr[i] || 0));
      var c = Math.max(0, Math.min(SCULPT_MAX, Math.round(SCULPT_MID + v * SCULPT_MID)));
      if (c !== SCULPT_MID) any = true;
      raw += SCULPT_CHARS.charAt(c);
    }
    if (!any) return '';
    var mid = SCULPT_CHARS.charAt(SCULPT_MID);
    return raw.replace(new RegExp(mid + '{4,}', 'g'), function (m) {
      var out = '';
      for (var n = m.length; n > 0; n -= SCULPT_MAX) {
        var take = Math.min(SCULPT_MAX, n);
        out += take >= 4 ? '~' + SCULPT_CHARS.charAt(take) : new Array(take + 1).join(mid);
      }
      return out;
    });
  }

  /* ──────────────── 페이지 간 사양 전달 (URL 쿼리) ──────────────── */

  var SPEC_KEYS = ['modelId', 'width', 'thickness', 'size', 'metal', 'texture', 'grain', 'profile',
    'plateSize', 'backThickness', 'comfort', 'organic', 'sculpt', 'sculptW', 'relief', 'sculptWa', 'sculptWb', 'matte', 'matteMap', 'engrave', 'stoneAt', 'stars', 'holes', 'draw',
    'stoneHeight', 'stoneAngle', 'stoneCount', 'epoxyLines', 'setting', 'stoneType', 'stone', 'stoneSize', 'stoneShape', 'cubicColor', 'plating', 'oxidize', 'epoxy', 'epoxyCoverage',
    'engraving', 'reviewEvent', 'ilju', 'qty'];

  /** 사양 → URL 쿼리 문자열 (리포트 → 스튜디오 → 주문으로 넘길 때 사용) */
  function specToQuery(spec, extra) {
    var q = [];
    SPEC_KEYS.forEach(function (k) {
      var v = spec[k];
      if (v === null || v === undefined || v === '' || v === false) return;
      // 지금 고른 원석과 상관없는 값은 주소에 싣지 않는다 (링크가 길어지고 헷갈립니다)
      if (k === 'cubicColor' && spec.stoneType !== 'cubic') return;
      if (k === 'grain' && spec.texture !== 'sandbar') return;
      if (k === 'stone' && spec.stoneType !== 'natural') return;
      if (k === 'stoneShape' && spec.stoneType !== 'natural') return;
      if (k === 'epoxyCoverage' && !spec.epoxy) return;
      q.push(encodeURIComponent(k) + '=' + encodeURIComponent(v));
    });
    if (extra) Object.keys(extra).forEach(function (k) {
      q.push(encodeURIComponent(k) + '=' + encodeURIComponent(extra[k]));
    });
    return q.join('&');
  }

  /** URL 쿼리 → 사양. 모델을 찾을 수 없으면 기본 모델로 돌아갑니다. */
  /** 각인 글자 수 상한 — config.js 의 order.engraveMax 한 곳에서 옵니다 */
  function engraveMax() {
    var n = ONM.CONFIG && ONM.CONFIG.order && ONM.CONFIG.order.engraveMax;
    return (typeof n === 'number' && n > 0) ? n : 8;
  }

  function specFromQuery(search) {
    var p = new URLSearchParams(search || (typeof location !== 'undefined' ? location.search : ''));
    var model = ONM.rings.getModel(p.get('modelId')) || MODELS[0];
    var record = p.get('ilju') && ONM.ILJU ? ONM.ILJU[p.get('ilju')] : null;
    var spec = defaultSpec(model, record, { metal: p.get('metal') || undefined });
    ['width', 'thickness', 'size', 'plateSize', 'backThickness', 'comfort', 'organic',
     'stoneHeight', 'stoneAngle'].forEach(function (k) {
      var v = parseFloat(p.get(k));
      if (!isNaN(v)) spec[k] = v;
    });
    if (p.get('stoneType')) spec.stoneType = p.get('stoneType');
    if (p.get('stoneSize')) spec.stoneSize = parseFloat(p.get('stoneSize'));
    if (p.get('plating')) spec.plating = p.get('plating');
    if (p.has('oxidize')) spec.oxidize = p.get('oxidize') === 'true';
    if (p.has('epoxy')) spec.epoxy = p.get('epoxy') || '';
    if (p.get('epoxyCoverage')) spec.epoxyCoverage = p.get('epoxyCoverage');
    if (p.has('cubicColor')) spec.cubicColor = p.get('cubicColor') || '';
    if (p.get('stoneShape')) spec.stoneShape = p.get('stoneShape');
    if (p.get('sculpt')) spec.sculpt = p.get('sculpt').slice(0, SCULPT_N);
    if (p.get('sculptW')) spec.sculptW = p.get('sculptW').slice(0, SCULPT_N);
    if (p.get('sculptWa')) spec.sculptWa = p.get('sculptWa').slice(0, SCULPT_N);
    if (p.get('sculptWb')) spec.sculptWb = p.get('sculptWb').slice(0, SCULPT_N);
    if (p.get('relief')) spec.relief = reliefWrite(reliefRead(p.get('relief').slice(0, RELIEF_N * 2)));
    if (p.get('matteMap')) spec.matteMap = reliefWrite(reliefRead(p.get('matteMap').slice(0, RELIEF_N * 2)));
    if (p.get('matte')) spec.matte = p.get('matte').slice(0, SCULPT_N);
    if (p.get('engrave')) spec.engrave = p.get('engrave').slice(0, ENGRAVE_X * ENGRAVE_Y);
    if (p.has('stoneAt')) spec.stoneAt = p.get('stoneAt') || '';
    if (p.has('stars')) spec.stars = starWrite(starList({ stars: p.get('stars') || '' }));
    if (p.has('holes')) spec.holes = holeWrite(holeList({ holes: p.get('holes') || '' }));
    if (p.has('draw')) spec.draw = drawWrite(drawStrokes({ draw: p.get('draw') || '' }));
    if (p.get('stoneCount')) spec.stoneCount = Math.max(1, Math.min(8, parseInt(p.get('stoneCount'), 10) || 1));
    if (p.get('epoxyLines')) spec.epoxyLines = Math.max(1, Math.min(3, parseInt(p.get('epoxyLines'), 10) || 1));
    if (p.get('texture') && TEXTURE_LABEL[p.get('texture')]) spec.texture = p.get('texture');
    if (p.get('grain') && GRAIN_LABEL[p.get('grain')]) spec.grain = p.get('grain');
    if (p.get('profile')) spec.profile = p.get('profile');
    if (p.get('setting')) spec.setting = p.get('setting');
    if (p.has('stone')) spec.stone = p.get('stone') ? (ONM.stoneName ? ONM.stoneName(p.get('stone')) : p.get('stone')) : null;
    /* 주소에 긴 각인이 실려 와도 제한을 넘기지 않게 여기서 잘라 둡니다.
     * 입력칸의 maxlength 는 사람이 칠 때만 막아 주기 때문입니다. */
    if (p.get('engraving')) spec.engraving = p.get('engraving').slice(0, engraveMax());
    if (p.has('reviewEvent')) spec.reviewEvent = p.get('reviewEvent') === 'true';
    if (p.get('ilju')) spec.ilju = p.get('ilju');
    spec.quantity = Math.max(1, parseInt(p.get('qty'), 10) || 1);
    return normalizeFinish(spec);
  }

  /** 슬라이더 범위를 모델 한계와 전체 한계 중 좁은 쪽으로 맞춘다 */
  /* 두께는 인장(판이 붙는 모양)만 빼고 어느 반지든 1.4mm까지 줄일 수 있습니다.
   * 모델 최솟값이 이미 1.4mm보다 얇으면 그 값을 그대로 둡니다. */
  var THIN_MIN = 1.4;
  /* 알(모이사나이트·큐빅·천연석)을 앉히면 자리를 파거나 물려야 해서 1.6mm 밑으로는 못 내립니다.
   * spec 을 넘겨 줄 때만 적용됩니다 (알은 앞쪽에 앉으니 뒤쪽 두께에는 넘기지 않습니다). */
  var STONE_MIN = 1.6;

  function limitsFor(model, key, spec) {
    var hard = CONFIG.limits[key];
    var m = model ? model[key] : null;
    var min = m ? Math.max(hard.min, m[0]) : hard.min;
    var max = m ? Math.min(hard.max, m[2]) : hard.max;
    if (key === 'thickness' && model && model.profile !== 'signet') {
      min = Math.max(hard.min, Math.min(min, THIN_MIN));
    }
    if (key === 'thickness' && spec && spec.stoneType && spec.stoneType !== 'none') {
      min = Math.min(max, Math.max(min, STONE_MIN));
    }
    return { min: min, max: max };
  }

  ONM.rings = {
    engraveMax: engraveMax,
    sizeSurcharge: sizeSurcharge,
    comfortLabel: comfortLabel,
    specToQuery: specToQuery,
    specFromQuery: specFromQuery,
    limitsFor: limitsFor,

    FAMILIES: FAMILIES,
    MODELS: MODELS,
    PROFILE_LABEL: PROFILE_LABEL,
    STONE_TYPE_LABEL: STONE_TYPE_LABEL,
    metalColor: metalColor,
    stoneColorOf: stoneColorOf,
    stoneMm: stoneMm,
    sizePrice: sizePrice,
    SCULPT_N: SCULPT_N,
    sculptRead: sculptRead,
    sculptWrite: sculptWrite,
    ENGRAVE_X: ENGRAVE_X,
    ENGRAVE_Y: ENGRAVE_Y,
    engraveRead: engraveRead,
    engraveWrite: engraveWrite,
    reliefRead: reliefRead,
    reliefWrite: reliefWrite,
    hasAddedFlesh: hasAddedFlesh,
    hasWidened: hasWidened,
    stoneAngles: stoneAngles,
    starList: starList,
    starWrite: starWrite,
    holeList: holeList,
    holeWrite: holeWrite,
    drawStrokes: drawStrokes,
    drawWrite: drawWrite,
    STAR_MIN: STAR_MIN,
    STAR_MAX: STAR_MAX,
    hasSculpt: hasSculpt,
    sizesFor: sizesFor,
    settingsFor: settingsFor,
    stoneLabel: stoneLabel,
    TEXTURE_LABEL: TEXTURE_LABEL,
    SETTING_LABEL: SETTING_LABEL,
    SETTING_DESC: SETTING_DESC,
    epoxyPrice: epoxyPrice,
    recommend: recommend,
    defaultSpec: defaultSpec,
    readStyleBias: readStyleBias,
    sizeToInnerDiameter: sizeToInnerDiameter,
    estimatePrice: estimatePrice,
    priceText: priceText,
    priceBreakdown: priceBreakdown,
    needsConsult: needsConsult,
    normalizeFinish: normalizeFinish,
    TEXTURE_DESC: TEXTURE_DESC,
    GRAIN_LABEL: GRAIN_LABEL,
    textureLabel: textureLabel,
    formatKRW: formatKRW,
    ringSvg: ringSvg,
    describeSpec: describeSpec,
    getModel: function (id) {
      id = RETIRED[id] || id;
      return MODELS.filter(function (m) { return m.id === id; })[0] || null;
    },
    esc: esc
  };
})(typeof window !== 'undefined' ? window : globalThis);
