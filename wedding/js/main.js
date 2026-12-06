console.log("🔥 main.js 파일 맨 윗줄 로드됨!");
/* ==========================================================================
   Gallery & Modal Carousel Logic
   ========================================================================== */
// Unsplash 기반 고화질 웨딩 목업 15장
const galleryImages = [
  "./images/img1.jpeg",
 "./images/img2.jpeg",
 "./images/img3.jpeg",
"./images/img4.jpeg",
"./images/img5.jpeg",
"./images/img6.jpeg",
"./images/img7.jpeg",
"./images/img7-1.jpeg",
"./images/img8.jpeg",
"./images/img9.jpeg",
  "./images/img10.jpeg",
   "./images/img10-1.jpeg",
  "./images/img11.jpeg",
  "./images/img12.jpeg",
  "./images/img13.jpeg",
   "./images/img14.jpeg",
"./images/img15.jpeg",
"./images/img16.jpeg",
"./images/img17.jpeg",
"./images/img18.jpeg",
    "./images/img19.jpeg",
];

let currentIndex = 0;
let touchStartX = 0;
let touchEndX = 0;

// 그리드 15장 렌더링
function renderGallery() {
  const grid = document.getElementById("galleryGrid");
  if (!grid) return;
  
  grid.innerHTML = galleryImages.map((src, idx) => `
    <div class="gallery-item" onclick="openGalleryModal(${idx})">
      <img src="${src}" alt="갤러리 사진 ${idx + 1}" loading="lazy">
    </div>
  `).join('');

  document.getElementById("totalIdx").textContent = galleryImages.length;
}

function openGalleryModal(index) {
  currentIndex = index;
  updateModalView();
  document.getElementById("galleryModal").classList.add("show");
  document.body.style.overflow = "hidden"; // 배경 스크롤 방지
}

function closeGalleryModal() {
  document.getElementById("galleryModal").classList.remove("show");
  document.body.style.overflow = "";
}

function closeModalOnBackdrop(e) {
  if (e.target.id === "galleryModal" || e.target.classList.contains("modal-img-wrap")) {
    closeGalleryModal();
  }
}

let modalLoadToken = 0; // 버튼을 빠르게 연타할 때 이전 사진이 덮어쓰는 것 방지

function updateModalView() {
  const modalImg = document.getElementById("modalImg");
  const targetSrc = galleryImages[currentIndex];
  const currentToken = ++modalLoadToken;

  // 1. 숫자 카운터 즉시 변경
  document.getElementById("currentIdx").textContent = currentIndex + 1;

  // 2. 이전 사진 잔상 즉시 제거
  modalImg.style.transition = "none";
  modalImg.style.opacity = 0;
  modalImg.removeAttribute("src");

  // 3. 새 이미지를 미리 완전히 로드 & 디코딩한 뒤 표시
  const loader = new Image();
  loader.src = targetSrc;

  loader.onload = () => {
    // 로딩 중에 사용자가 다음 버튼을 또 눌렀다면 이전 요청 무시
    if (currentToken !== modalLoadToken) return;

    modalImg.src = targetSrc;
    requestAnimationFrame(() => {
      modalImg.style.transition = "opacity 0.15s ease";
      modalImg.style.opacity = 1;
    });
  };
}

function prevSlide(e) {
  if (e) e.stopPropagation();
  currentIndex = (currentIndex === 0) ? galleryImages.length - 1 : currentIndex - 1;
  updateModalView();
}

function nextSlide(e) {
  if (e) e.stopPropagation();
  currentIndex = (currentIndex === galleryImages.length - 1) ? 0 : currentIndex + 1;
  updateModalView();
}

// 모바일 터치 스와이프 지원 (DOMContentLoaded 내부로 이동)
document.addEventListener("DOMContentLoaded", () => {
  renderGallery(); // 갤러리 이미지 그리기

  const modalArea = document.getElementById("galleryModal");
  if (modalArea) {
    modalArea.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    modalArea.addEventListener("touchend", (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    }, { passive: true });
  }
});

function handleSwipe() {
  const diff = touchEndX - touchStartX;
  if (Math.abs(diff) > 40) { // 40px 이상 스와이프 시 전환
    if (diff > 0) prevSlide();
    else nextSlide();
  }
}

// 갤러리 및 모달 영역 길게 누르기/우클릭 차단
document.addEventListener("contextmenu", function (e) {
  if (
    e.target.tagName === "IMG" ||
    e.target.closest(".gallery-item") ||
    e.target.closest(".modal-img-wrap") ||
    e.target.closest(".gallery-modal")
  ) {
    e.preventDefault();
  }
}, { passive: false });
// ==========================================================================
// BGM Controller (디버그 콘솔 강화 버전)
// ==========================================================================
var isPlaying = false;

// 1. 오디오 기본 상태 로깅
// 기존 코드:
// if (!bgm) { ... }  <-- 여기서 bgm 변수가 선언되지 않아 죽음

// 수정 코드:
var bgm = document.getElementById("bgmAudio");

if (!bgm) {
  console.error("❌ [BGM] #bgmAudio 태그를 찾지 못했습니다.");
} else {
  console.log("🔍 [BGM] 오디오 태그 감지 완료. 현재 경로:", bgm.currentSrc || bgm.querySelector('source')?.src);
  
  bgm.addEventListener("error", function(e) {
    console.error("❌ [BGM 에러 이벤트 발생]:", bgm.error);
  });

  bgm.addEventListener("canplay", function() {
    console.log("✅ [BGM] canplay - 오디오 재생 준비 완료");
  });
}
function toggleBgm() {
  console.log("🔘 [BGM] 버튼 클릭됨. 현재 isPlaying 상태:", isPlaying);
var bgm = document.getElementById("bgmAudio");
var bgmBtn = document.getElementById("bgmBtn");

  if (!bgm) {
    console.error("❌ [BGM] bgm 객체가 없습니다.");
    return;
  }

  if (isPlaying) {
    bgm.pause();
    if (bgmBtn) bgmBtn.classList.remove("playing");
    isPlaying = false;
    console.log("⏸️ [BGM] 일시정지 완료");
  } else {
    bgm.volume = 1.0;
    console.log("▶️ [BGM] play() 호출 시도...");

    var playPromise = bgm.play();

    if (playPromise !== undefined) {
      playPromise
        .then(function() {
          console.log("🎶 [BGM] 재생 성공! 정상 출력 중");
          if (bgmBtn) bgmBtn.classList.add("playing");
          isPlaying = true;
        })
        .catch(function(err) {
          console.error("🚨 [BGM] play() 거부/실패:", err.name, err.message);
        });
    }
  }
}

// ==========================================================================
// 첫 터치/클릭 시 자동 재생 & 초기화
// ==========================================================================
document.addEventListener("DOMContentLoaded", function() {
  renderGallery();

  // 1. 모바일 터치 스와이프 지원 (모달)
  var modalArea = document.getElementById("galleryModal");
  if (modalArea) {
    modalArea.addEventListener("touchstart", function(e) {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    modalArea.addEventListener("touchend", function(e) {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
    }, { passive: true });
  }

  // 2. 화면 첫 터치/클릭 시 BGM 자동 재생 (1회성)
  function handleFirstInteraction() {
    var bgm = document.getElementById("bgmAudio");
    var bgmBtn = document.getElementById("bgmBtn");

    if (bgm && !isPlaying) {
      bgm.volume = 1.0;
      var playPromise = bgm.play();

      if (playPromise !== undefined) {
        playPromise
          .then(function() {
            if (bgmBtn) bgmBtn.classList.add("playing");
            isPlaying = true;
            console.log("🎶 첫 인터랙션 감지: BGM 자동 재생 시작");
          })
          .catch(function(err) {
            console.log("브라우저 자동재생 제약 유지:", err.message);
          });
      }
    }

    // 재생 시도 후 터치 이벤트 리스너 제거 (중복 실행 방지)
    document.removeEventListener("touchstart", handleFirstInteraction);
    document.removeEventListener("click", handleFirstInteraction);
    document.removeEventListener("scroll", handleFirstInteraction);
  }

  // 화면 터치, 클릭, 스크롤 감지 (once 옵션 부여)
  document.addEventListener("touchstart", handleFirstInteraction, { passive: true });
  document.addEventListener("click", handleFirstInteraction, { passive: true });
  document.addEventListener("scroll", handleFirstInteraction, { passive: true });
});

/**
 * 아코디언 드롭다운 토글 함수
 */
function toggleAccordion(button) {
  const item = button.closest('.accordion-item');
  const body = item.querySelector('.accordion-body');
  const isOpen = item.classList.contains('active');

  if (isOpen) {
    // 닫기
    body.style.maxHeight = null;
    item.classList.remove('active');
  } else {
    // 열기
    item.classList.add('active');
    body.style.maxHeight = body.scrollHeight + "px";
  }
}

// ==========================================================================
// D-Day Counter (2027년 1월 23일 11:20 기준)
// ==========================================================================
function updateDday() {
  var ddayEl = document.getElementById("ddayCount");
  var bannerEl = document.getElementById("ddayBanner");

  if (!ddayEl || !bannerEl) {
    return;
  }

  // 2027년 1월 23일 11:20
  var targetDate = new Date(2027, 0, 23, 11, 20, 0);
  var now = new Date();

  // 날짜 단위(자정 기준) 계산
  var targetMidnight = new Date(targetDate.getFullYear(), targetDate.getMonth(), targetDate.getDate());
  var todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  var diffTime = targetMidnight - todayMidnight;
  var diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));


  if (diffDays > 0) {
    ddayEl.textContent = diffDays;
  } else if (diffDays === 0) {
    bannerEl.innerHTML = "축복의 날, <span class='dday-highlight'>오늘</span>입니다 ♥";
  } else {
    bannerEl.innerHTML = "소중한 축복 속에 <span class='dday-highlight'>예식</span>을 마쳤습니다 ♥";
  }
}


// 초기 실행
document.addEventListener("DOMContentLoaded", () => {
  renderGallery();
});

// DOM 완료 후 실행
window.addEventListener("load", function() {
    updateDday();
});

document.addEventListener('DOMContentLoaded', () => {
  const walkingOutside = document.getElementById('walking-outside-gif');
  const photoInside = document.getElementById('photo-inside-gif');

  // 1. 애니메이션 시작
  if (walkingOutside) {
    walkingOutside.classList.add('start-walk');
  }

  // 2. 2.7초 뒤 액자 위치 도착 시점에 액자 안 GIF 켜기
  setTimeout(() => {
    if (photoInside) {
      photoInside.classList.add('landed');
    }
  }, 5000);
});

// 하객 이름 입력
document.addEventListener("DOMContentLoaded", function() {
    // 1. URL의 쿼리 파라미터 가져오기 (예: ?name=홍길동)
    const urlParams = new URLSearchParams(window.location.search);
    const guestName = urlParams.get('name');

    // 2. 이름을 출력할 요소 선택
    const guestNameElement = document.getElementById('guest-name');

    // 3. 파라미터에 이름이 존재하면 해당 이름으로 변경
    if (guestName && guestName.trim() !== "") {
        // 디코딩 처리 및 XSS 방지를 위한 안전한 텍스트 삽입
        guestNameElement.innerText = guestName; 
    } else {
        // 이름이 없을 경우 기본 문구 (예: '소중한 분' 또는 '고마운 분')
        guestNameElement.innerText = "소중한 분";
    }
});

document.addEventListener("DOMContentLoaded", function() {
    // URL에서 name 파라미터 가져오기 (예: ?name=홍길동)
    const urlParams = new URLSearchParams(window.location.search);
    const guestName = urlParams.get('name');

    // 클래스가 .guest-name인 모든 요소들을 가져옴 (여러 개 존재 가능)
    const nameTargets = document.querySelectorAll('.guest-name');

    // 변경할 텍스트 결정 (파라미터가 있으면 값 사용, 없으면 기본값)
    const displayName = (guestName && guestName.trim() !== "") ? guestName : "소중한 분";

    // 가져온 모든 태그에 반복문으로 텍스트 적용
    nameTargets.forEach(el => {
        el.innerText = displayName;
    });
});

// 다국어 딕셔너리 데이터
const translations = {
  ko: {
    toLabel: "To.",
    inviteText: "유승태 & 이나현의 결혼에 초대합니다.",
    defaultGuest: "소중한 분",
    invitationTitle: "유승태 & 이나현의 결혼에 초대합니다.",
    heroNames: "유승태 & 이나현",
    inviteMessage: "유승태 &amp; 이나현의 결혼에 초대합니다.",
    invitationText: "서로 마주 보며 키워온 사랑으로 이제는 같은 곳을 바라보며<br> 함께 걸어가려 합니다.<br><br>저희 두 사람의 새로운 시작에<br>따뜻한 축복을 더해 주시면 감사하겠습니다.<br><br>귀한 시간을 내어 함께해 주시는 모든 분들의 마음을<br>오래도록 소중히 간직하겠습니다.",
    hallName: "더파티움 여의도 그랜드컨벤션홀",
    hallAddress: "서울특별시 영등포구 은행로 30 중소기업중앙회",
    toGroom: "신랑에게",
    toBride: "신부에게",
    familyRelation: "<p><strong>유찬욱 · 유경옥</strong>의 아들 <strong>유승태</strong></p><br><p><strong>이진섭 · 이연주</strong>의 딸 <strong>이나현</strong></p>",
    ddayBanner: "예식일까지 <span class='dday-highlight' id='ddayCount'>-</span>일 남았습니다.",
    accountMessage: "참석이 어려우신 분들을 위해 기재했습니다<br>너그러운 마음으로 양해 부탁드립니다.",
    weddingDate: "2027년 1월 23일 토요일", 
    weddingTime: "2027년 1월 23일 토요일 오전 11시 20분",
  },

  en: {
  toLabel: "To.",
  inviteText: "You are cordially invited to the wedding of Seungtae & Nahyun.",
  defaultGuest: "Our Valued Guest",
  invitationTitle: "You are cordially invited to the wedding of Seungtae & Nahyun.",
  heroNames: "Seungtae Yu & Nahyun Lee",
  inviteMessage: "You are cordially invited to the wedding of Seungtae Yu &amp; Nahyun Lee.",
  invitationText: "We have nurtured our love by looking into each other's eyes,<br>and now we wish to walk forward looking in the same direction together.<br><br>We would be deeply grateful<br>if you could send your warm blessings to our new beginning.",
  hallName: "The Partyum Yeouido Grand Convention Hall",
  hallAddress: "30, Eunhaeng-ro, Yeongdeungpo-gu, Seoul (Korea Federation of SMEs)",
  toGroom: "To Groom",
  toBride: "To Bride",
  familyRelation: "<p><strong>Seungtae</strong>, son of <strong>Chanwook Yu & Gyeongok Yu</strong></p><br><p><strong>Nahyun</strong>, daughter of <strong>Jinseop Lee & Yeonju Lee</strong></p>",
  ddayBanner: "There are <span class='dday-highlight' id='ddayCount'>-</span> days left until the wedding.",
  accountMessage: "For those who wish to express their warm regards,<br>we have provided our account numbers below.",
  weddingDate: "January 23th, Sat", 
  weddingTime: "11:20 AM January 23th, Sat 2027"
},

fr: {
  toLabel: "À.",
  inviteText: "Vous êtes cordialement invités au mariage de Seungtae & Nahyun.",
  defaultGuest: "Cher invité",
  invitationTitle: "Vous êtes cordialement invités au mariage de Seungtae & Nahyun.",
  heroNames: "Seungtae Yu & Nahyun Lee",
  inviteMessage: "Vous êtes cordialement invités au mariage de Seungtae Yu &amp; Nahyun Lee.",
  invitationText: "Après avoir nourri notre amour en nous regardant dans les yeux,<br>nous souhaitons désormais avancer ensemble dans la même direction.<br><br>Nous serions ravis<br>de recevoir vos chaleureuses bénédictions pour notre nouveau départ.",
  hallName: "The Partyum Yeouido Grand Convention Hall",
  hallAddress: "30, Eunhaeng-ro, Yeongdeungpo-gu, Séoul",
  toGroom: "Au marié",
  toBride: "À la mariée",
  familyRelation: "<p><strong>Seungtae</strong>, fils de <strong>Chanwook Yu & Gyeongok Yu</strong></p><br><p><strong>Nahyun</strong>, fille de <strong>Jinseop Lee & Yeonju Lee</strong></p>",
  ddayBanner: "Il reste <span class='dday-highlight' id='ddayCount'>-</span> jours avant le mariage.",
  accountMessage: "Pour ceux qui souhaitent nous témoigner leur affection,<br>nous vous indiquons nos numéros de compte ci-dessous.",
  weddingDate: "11:20 samedi 23 janvier 2027",
  weddingTime: "111:20 samedi 23 janvier 2027"
}, 
};

document.addEventListener("DOMContentLoaded", function() {
  // 1. URL 파라미터나 기본값으로 언어 설정 (예: ?lang=en, 기본값은 ko)
  const urlParams = new URLSearchParams(window.location.search);
  const lang = urlParams.get('lang') || 'ko';

  // 지원하지 않는 언어면 한국어로 폴백
  const currentLang = translations[lang] ? lang : 'ko';

  // 2. data-i18n 속성이 있는 모든 요소를 찾아 텍스트 교체
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[currentLang][key]) {
      el.innerHTML = translations[currentLang][key];
    }
  });

  // 3. 게스트 이름 처리 (URL에 name이 없을 때 언어별 기본값 적용)
  const guestName = urlParams.get('name');
  const nameTargets = document.querySelectorAll('.guest-name');
  const displayName = (guestName && guestName.trim() !== "") ? guestName : translations[currentLang].defaultGuest;

  nameTargets.forEach(el => {
    el.innerText = displayName;
  });
});

function copyAccount(accountNumber) {
  // 최신 브라우저 클립보드 API 시도
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(accountNumber).then(() => {
      showToast();
    }).catch(() => {
      fallbackCopy(accountNumber);
    });
  } else {
    // 카카오톡 인앱 브라우저 등 구형/비보안 환경 대응
    fallbackCopy(accountNumber);
  }
}

function fallbackCopy(text) {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.style.position = "fixed";
  textArea.style.left = "-9999px";
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    document.execCommand('copy');
    showToast();
  } catch (err) {
    alert('계좌번호 복사에 실패했습니다. 직접 복사해 주세요: ' + text);
  }
  document.body.removeChild(textArea);
}

function showToast() {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.classList.add('show'); // CSS의 토스트 활성화 클래스명에 맞춰주세요 (예: 'show' 또는 'active')
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2000);
}

// 방명록
const GUESTBOOK_API_URL = "https://script.google.com/macros/s/AKfycbwCiPekUZasq7N4ZYEYCdjsQsykP-diT1jMtCLObuMinNZ_8N4TE3s0EqUrfmPFt52S/exec";

// XSS 방지용 텍스트 변환
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// 1. 방명록 목록 불러오기
async function loadGuestbook() {
  const listEl = document.getElementById("guestbookList");
  if (!listEl) return;

  try {
    const res = await fetch(GUESTBOOK_API_URL);
    const json = await res.json();

    if (!json.data || json.data.length === 0) {
      listEl.innerHTML = `<p class="gb-empty">첫 번째 축하 메시지를 남겨주세요!</p>`;
      return;
    }

    listEl.innerHTML = json.data.map(item => `
      <div class="gb-card">
        <div class="gb-card-header">
          <span class="gb-author">${escapeHtml(item.name)}</span>
          <div class="gb-meta">
            <span>${escapeHtml(item.date)}</span>
            <button type="button" class="gb-delete-btn" onclick="deleteGuestbook('${item.id}')">✕</button>
          </div>
        </div>
        <p class="gb-content">${escapeHtml(item.message)}</p>
      </div>
    `).join("");
  } catch (err) {
    listEl.innerHTML = `<p class="gb-empty">방명록을 불러오지 못했습니다.</p>`;
  }
}

// 2. 방명록 등록하기
document.getElementById("guestbookForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const btn = document.getElementById("gbSubmitBtn");
  const name = document.getElementById("gbName").value.trim();
  const password = document.getElementById("gbPassword").value.trim();
  const message = document.getElementById("gbMessage").value.trim();

  if (!name || !password || !message) return;

  btn.disabled = true;
  btn.textContent = "등록 중...";

  try {
    // Apps Script CORS 우회를 위해 text/plain으로 전송
    const res = await fetch(GUESTBOOK_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "create", name, password, message })
    });
    const result = await res.json();

    if (result.status === "success") {
      document.getElementById("guestbookForm").reset();
      await loadGuestbook();
    } else {
      alert("등록에 실패했습니다.");
    }
  } catch (err) {
    alert("네트워크 오류가 발생했습니다.");
  } finally {
    btn.disabled = false;
    btn.textContent = "축하 메시지 남기기";
  }
});

// 3. 방명록 삭제하기
async function deleteGuestbook(id) {
  const password = prompt("작성 시 입력한 비밀번호를 입력해주세요.");
  if (!password) return;

  try {
    const res = await fetch(GUESTBOOK_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "delete", id, password })
    });
    const result = await res.json();

    alert(result.message);
    if (result.status === "success") {
      await loadGuestbook();
    }
  } catch (err) {
    alert("삭제 처리 중 오류가 발생했습니다.");
  }
}

// 페이지 로드 시 방명록 실행
document.addEventListener("DOMContentLoaded", loadGuestbook);

