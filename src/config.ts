export const siteConfig = {
  name: "김창수",
  student: "2023810013_김창수",
  title: "한경국립대학교 컴퓨터공학 전공",
  description: "김창수의 웹프로그래밍 포트폴리오와 공공데이터 매시업 프로젝트",
  accentColor: "#155e63",
  github: "https://github.com/kchs04",
  aboutMe: "웹프로그래밍 실습에서 대기질, 문화행사, 도서관 공공데이터를 웹에서 조회하는 프로젝트를 만들었습니다. 지역과 분야를 선택하면 필요한 정보를 표, 카드, 지도로 확인할 수 있습니다.",
  projects: [
    {
      name: "Air Pollution Inquiry Mashup",
      description: "시도를 선택하면 카카오 지도에서 선택한 지역을 확인하고, 에어코리아 실시간 대기질과 미세먼지 예보를 표로 살펴볼 수 있습니다.",
      link: "https://air-pollution5.netlify.app/",
      skills: ["에어코리아", "Kakao Maps"],
    },
    {
      name: "서울시 문화행사 알리미",
      description: "관심 있는 공연 분야를 선택해 서울시 문화행사의 제목, 기간, 장소를 찾고 행사 안내 페이지로 이동할 수 있습니다.",
      link: "https://seoul-event-notifier.netlify.app/",
      skills: ["서울 열린데이터광장", "JavaScript"],
    },
    {
      name: "Kakao Map을 이용한 서울시 공공도서관 검색 Mashup",
      description: "자치구를 선택해 주변 공공도서관을 지도와 목록에서 찾고 주소, 연락처, 휴관일을 확인할 수 있습니다.",
      link: "https://seoul-library-search-mashup.netlify.app/",
      skills: ["서울 열린데이터광장", "Kakao Maps"],
    },
  ],
};
