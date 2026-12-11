/**
 * 브랜드별 문구, 연락처, 사진 경로, 테마를 이 파일에서 관리합니다.
 * 샘플 연락처를 실값으로 바꾸면 상담 버튼이 해당 채널로 연결됩니다.
 */
export interface MenuSection {
  eyebrow: string;
  title: string;
  all: string;
  filterLabel: string;
  currencySuffix: string;
  emptyMessage: string;
  items: readonly {
    id: string;
    category: string;
    label: string;
    name: string;
    description: string;
    price: number | string;
    image: string;
    alt: string;
  }[];
}

const brand = {
  "name": "온결 필라테스",
  "latinName": "ONGYEOL PILATES",
  "icon": "leaf"
} as const;

const contact = {
  "phone": "02-0000-0000",
  "kakaoOpenChatUrl": "https://open.kakao.com/o/REPLACE_ME",
  "instagramUrl": "https://www.instagram.com/REPLACE_ME/",
  "address": "서울 성동구 성수이로 68, 3층",
  "transit": "성수역 3번 출구에서 도보 약 6분",
  "hours": "평일 08:00–21:00 · 토요일 09:00–15:00",
  "lastOrder": "일요일·공휴일 휴무 · 전 수업 예약제"
};

const bookingLabel = "체험 수업 예약";
const visitTitle = "오시는 길";

export const siteConfig = {
  locale: "ko-KR",
  lang: "ko",
  brand,
  meta: {
    title: `${brand.name} | 성수동 1:1 기구 필라테스`,
    description: "성수동에서 리포머와 타워로 배우는 1:1 기구 필라테스. 담당 강사의 지도 경력과 프로그램을 살펴보고 첫 체험 수업을 예약하세요.",
  },
  theme: {
    "--canvas": "#f8f5ed",
    "--paper": "#fffcf4",
    "--wash": "#eee8de",
    "--ink": "#332f2b",
    "--muted": "#676057",
    "--line": "#d8d1c5",
    "--primary": "#433d38",
    "--primary-hover": "#302b27",
    "--accent": "#775e4b",
    "--accent-light": "#e0c0a1",
    "--light": "#fff9ed",
    "--shade": "#1c1917",
    "--kakao": "#fee500",
    "--on-kakao": "#271f12"
  },
  navigation: {
    label: "주요 메뉴", skip: "본문 바로가기", toggle: "메뉴 열기", close: "메뉴 닫기",
    home: `${brand.name} 처음으로`, booking: bookingLabel,
    links: [
      { href: "#about", label: "스튜디오 소개" },
      { href: "#menu", label: "프로그램" },
      { href: "#reviews", label: "회원 후기" },
      { href: "#faq", label: "FAQ" },
      { href: "#visit", label: visitTitle },
    ],
  },
  hero: {
    "eyebrow": "PRIVATE PILATES · SEONGSU",
    "title": [
      "나에게 맞는",
      "움직임을 찾아서."
    ],
    "description": "발을 놓는 위치부터 숨을 내쉬는 순간까지.\n성수의 조용한 스튜디오에서 한 사람의 속도에 맞춰 수업합니다.",
    "image": "/images/hero.webp",
    "mobileImage": "/images/hero-mobile.webp",
    "imageAlt": "성수동 스튜디오에서 리포머에 앉은 회원과 옆에서 지도하는 강사",
    "primary": {
      "href": "#menu",
      "label": "프로그램 살펴보기"
    },
    "secondary": {
      "href": "#visit",
      "label": "오시는 길"
    },
    "location": "서울 · 성수동"
  },
  features: {
    "title": "스튜디오 소개",
    "items": [
      {
        "icon": "leaf",
        "title": "9년 차 한서인 대표강사",
        "description": "무용수 트레이닝 3년, 기구 개인 지도 6년"
      },
      {
        "icon": "armchair",
        "title": "예약 한 타임에 한 분",
        "description": "첫 상담부터 수업 기록까지 전담 강사가 관리"
      },
      {
        "icon": "store",
        "title": "리포머와 타워",
        "description": "두 기구를 오가며 내게 맞는 저항으로 연습"
      }
    ]
  },
  menu: {
    "eyebrow": "OUR PROGRAMS",
    "title": "1:1 수업 프로그램",
    "all": "전체",
    "filterLabel": "프로그램 종류",
    "currencySuffix": "원",
    "emptyMessage": "새 수업을 준비하고 있습니다.",
    "items": [
      {
        "id": "first-session",
        "category": "체험 수업",
        "label": "FIRST SESSION",
        "name": "첫 만남 체험 수업",
        "description": "평소 움직임과 운동 경험을 나눈 뒤, 리포머의 스프링 저항을 바꿔 가며 기본 동작을 익힙니다.",
        "price": 45000,
        "image": "/images/first-session.webp",
        "alt": "수업 전 테이블에서 움직임을 상의하는 강사와 회원"
      },
      {
        "id": "reformer",
        "category": "정규 수업",
        "label": "REFORMER BASICS",
        "name": "리포머 기초",
        "description": "발을 밀고 제자리로 돌아오는 동작부터 시작합니다. 호흡에 맞춰 캐리지를 고르게 움직이는 감각을 연습합니다.",
        "price": "50분 · 1:1",
        "image": "/images/reformer.webp",
        "alt": "원목 리포머의 캐리지와 스트랩"
      },
      {
        "id": "tower",
        "category": "정규 수업",
        "label": "TOWER PRACTICE",
        "name": "타워 밸런스",
        "description": "서거나 앉은 자세에서 양손으로 스프링을 당겨 봅니다. 강사가 좌우의 속도를 보며 저항과 범위를 조절합니다.",
        "price": "50분 · 1:1",
        "image": "/images/tower.webp",
        "alt": "스튜디오에서 타워 스프링으로 팔 동작을 연습하는 회원"
      }
    ]
  } satisfies MenuSection,
  reviews: {
    "eyebrow": "MEMBER NOTES",
    "title": "회원이 들려주는 수업",
    "items": [
      {
        "author": "지은",
        "occasion": "첫 체험 수업",
        "text": "기구가 낯설다고 말씀드렸더니 제가 직접 스프링을 걸어 보게 해 주셨어요. 첫 동작부터 긴장이 풀렸어요."
      },
      {
        "author": "수민",
        "occasion": "리포머 기초 6회차",
        "text": "지난번에 왼발이 먼저 떨어졌던 걸 강사님이 기억하시더라고요. 이번에는 양발로 끝까지 밀어 보는 데 집중했어요."
      },
      {
        "author": "유진",
        "occasion": "타워 개인 수업",
        "text": "강사님이 손잡이 높이를 조금 내려 주시니 어깨에 힘을 덜 주고 움직일 수 있었어요. 작은 차이를 느끼는 재미가 있어요."
      }
    ]
  },
  faq: {
    "eyebrow": "BEFORE YOUR SESSION",
    "title": "자주 묻는 질문",
    "items": [
      {
        "question": "운동이 처음인데 체험할 수 있나요?",
        "answer": "네. 체험 수업 50분에는 짧은 상담과 기구 사용 안내가 포함돼요. 운동 경험과 수업에서 해 보고 싶은 동작을 알려 주세요."
      },
      {
        "question": "체험 수업은 어떻게 예약하나요?",
        "answer": "카카오톡으로 원하시는 요일과 시간대 두 가지를 남겨 주세요. 강사가 가능한 시간을 확인해 답드리면 예약이 확정됩니다."
      },
      {
        "question": "어떤 옷을 준비하면 될까요?",
        "answer": "편하게 움직일 수 있는 운동복과 미끄럼 방지 양말을 준비해 주세요. 스튜디오 안에서 갈아입을 수 있어요."
      },
      {
        "question": "정규 수업도 같은 강사님과 진행하나요?",
        "answer": "네. 대표강사가 체험부터 정규 수업까지 이어서 지도합니다. 지난 시간에 사용한 스프링과 동작을 기록해 다음 수업에 반영해요."
      }
    ]
  },
  contact: {
    ...contact,
    eyebrow: "VISIT US", title: visitTitle, image: "/images/space.webp",
    imageAlt: "창가에 원목 리포머를 배치한 온결 필라테스 스튜디오",
    addressLabel: "주소", hoursLabel: "운영시간", phoneLabel: "전화",
    mapLabel: "카카오맵에서 보기",
    mapUrl: `https://map.kakao.com/?q=${encodeURIComponent(contact.address)}`,
    booking: bookingLabel, mobileBooking: "카카오톡 체험 수업 예약 문의", instagramLabel: "인스타그램",
    channels: {
      kakao: contact.kakaoOpenChatUrl.includes("REPLACE_ME") ? null : contact.kakaoOpenChatUrl,
      instagram: contact.instagramUrl.includes("REPLACE_ME") ? null : contact.instagramUrl,
      phone: contact.phone === "02-0000-0000" ? null : `tel:${contact.phone.replace(/[^\d+]/g, "")}`,
    },
    demo: { title: "체험 예약을 위한 데모 채널입니다", message: "운영 스튜디오의 연락처를 연결하면 체험 일정을 문의할 수 있습니다.", close: "확인" },
  },
  footer: {
    copyright: `© ${brand.latinName}`,
    demoNote: "포트폴리오 데모입니다. 강사 경력, 회원 후기와 스튜디오 정보는 예시입니다.",
    top: "맨 위로",
  },
  notFound: { title: "페이지를 찾을 수 없어요", home: "첫 화면으로" },
} as const;

export type ContactChannel = keyof typeof siteConfig.contact.channels;
