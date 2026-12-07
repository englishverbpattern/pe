// 「그림으로 말하는 전치사」 책 사는 곳 (index.html?buy 가 읽는다). 서점이 늘면 여기만 고쳐 GitHub p/buy.js 로 올린다.
window.BUY = {
  updated: "2026-12-07",
  books: [
    { vol: 1, name: "길",   sub: "한 그림 세 쓰임", cover: "cover-1.jpg",
      paper: [{ store: "예스24", url: "https://www.yes24.com/product/goods/203130363" },
              { store: "교보문고", url: "https://product.kyobobook.co.kr/detail/S000222143033" }],
      ebook: [{ store: "예스24", url: "https://www.yes24.com/product/goods/202593411" }] },
    { vol: 2, name: "자리", sub: "한 그림 세 쓰임", cover: "cover-2.jpg",
      paper: [{ store: "예스24", url: "https://www.yes24.com/product/goods/203130355" },
              { store: "교보문고", url: "https://product.kyobobook.co.kr/detail/S000222143034" }],
      ebook: [{ store: "예스24", url: "https://www.yes24.com/product/goods/202593412" }] },
    { vol: 3, name: "동사", sub: "동사와 만나면", cover: "cover-3.jpg",
      paper: [{ store: "예스24", url: "https://www.yes24.com/product/goods/203130347" },
              { store: "교보문고", url: "https://product.kyobobook.co.kr/detail/S000222143035" }],
      ebook: [{ store: "예스24", url: "https://www.yes24.com/product/goods/202799572" }] }
  ],
  price: { paper: "25,000원", ebook: "15,000원" },
  search: [
    { store: "알라딘",   url: "https://www.aladin.co.kr/search/wsearchresult.aspx?SearchTarget=All&SearchWord=%EA%B7%B8%EB%A6%BC%EC%9C%BC%EB%A1%9C%20%EB%A7%90%ED%95%98%EB%8A%94%20%EC%A0%84%EC%B9%98%EC%82%AC" }
  ]
};
