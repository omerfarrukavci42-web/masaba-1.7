// =========================================================================
// DOĞRULANMIŞ FIREBASE AYARLARI (masabasi-c386e / europe-west1)
const firebaseConfig = {
  apiKey: "AIzaSyA_H1ZuXl7Sa9CpbS_4Ftmd_WM8-ek3waM",
  authDomain: "masabasi-c386e.firebaseapp.com",
  databaseURL: "https://masabasi-c386e-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "masabasi-c386e",
  storageBucket: "masabasi-c386e.firebasestorage.app",
  messagingSenderId: "1084316385499",
  appId: "1:1084316385499:web:0863dc2a8fccde3dcf4cfe",
  measurementId: "G-7SGPG02PKF"
};

const MAX_SESSION_SECONDS = 5 * 3600;
const MAX_DESKS_PER_ROOM = 5;
// =========================================================================

const DESK_POSITIONS = [
  { left: 18, top: 64 },
  { left: 36, top: 50 },
  { left: 50, top: 68 },
  { left: 68, top: 50 },
  { left: 82, top: 64 }
];

const GIFTS = [
  { id: 'lamp', name: 'Sıcak Masa Lambası', hours: 1, icon: 'light', desc: 'Masana sıcak kehribar ışığı ekler.' },
  { id: 'matcha', name: 'Matcha Fincanı', hours: 3, icon: 'local_cafe', desc: '3 saatlik odaklanma sonrası açılır.' },
  { id: 'keyboard', name: 'Mekanik Klavye', hours: 5, icon: 'keyboard', desc: '5 saat çalışmaya ulaştığında açılır.' },
  { id: 'plant', name: 'Loft Sukulenti', hours: 8, icon: 'potted_plant', desc: '8 saat odaklanmanın simgesi canlı bitki.' },
  { id: 'vinyl', name: 'Gece Plakçaları', hours: 12, icon: 'album', desc: '12 saatlik maraton sonrası efsanevi ödül!' }
];

// Her oda tipi için 1..5 kişi doluluğuna göre tekil görseller
const ROOM_THEMES = {
  library: { label: 'Sessiz Kütüphane', emoji: '📚', prefix: 'assets/library', desc: 'Sıcak ahşap masalar, loş lamba ışığı ve tam sessizlik.' },
  loft: { label: 'Gece Loftu', emoji: '🌙', prefix: 'assets/loft', desc: 'Gece kuşları için sakin şehir manzaralı çalışma ortamı.' },
  cafe: { label: 'Sıcak Kafe', emoji: '☕', prefix: 'assets/cafe', desc: 'Kahve kokusu eşliğinde rahat ve keyifli odaklanma alanı.' },
  greenhouse: { label: 'Botanik Sera', emoji: '🌿', prefix: 'assets/greenhouse', desc: 'Bitkiler arasında ferah, doğal ve dinlendirici çalışma masaları.' }
};

const SOLO_SCENES = [
  { id: 'solo_01', name: 'Manzara #1', img: 'assets/solo/1/solo_01.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_02', name: 'Manzara #2', img: 'assets/solo/1/solo_02.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_03', name: 'Manzara #3', img: 'assets/solo/1/solo_03.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_04', name: 'Manzara #4', img: 'assets/solo/1/solo_04.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_05', name: 'Manzara #5', img: 'assets/solo/1/solo_05.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_06', name: 'Manzara #6', img: 'assets/solo/1/solo_06.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_07', name: 'Manzara #7', img: 'assets/solo/1/solo_07.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_08', name: 'Manzara #8', img: 'assets/solo/1/solo_08.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_09', name: 'Manzara #9', img: 'assets/solo/1/solo_09.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_10', name: 'Manzara #10', img: 'assets/solo/1/solo_10.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_11', name: 'Manzara #11', img: 'assets/solo/1/solo_11.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_12', name: 'Manzara #12', img: 'assets/solo/1/solo_12.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_13', name: 'Manzara #13', img: 'assets/solo/1/solo_13.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_14', name: 'Manzara #14', img: 'assets/solo/1/solo_14.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_15', name: 'Manzara #15', img: 'assets/solo/1/solo_15.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_16', name: 'Manzara #16', img: 'assets/solo/1/solo_16.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_17', name: 'Manzara #17', img: 'assets/solo/1/solo_17.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_18', name: 'Manzara #18', img: 'assets/solo/1/solo_18.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_19', name: 'Manzara #19', img: 'assets/solo/1/solo_19.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_20', name: 'Manzara #20', img: 'assets/solo/1/solo_20.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_21', name: 'Manzara #21', img: 'assets/solo/1/solo_21.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_22', name: 'Manzara #22', img: 'assets/solo/1/solo_22.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_23', name: 'Manzara #23', img: 'assets/solo/1/solo_23.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_24', name: 'Manzara #24', img: 'assets/solo/1/solo_24.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_25', name: 'Manzara #25', img: 'assets/solo/1/solo_25.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_26', name: 'Manzara #26', img: 'assets/solo/1/solo_26.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_27', name: 'Manzara #27', img: 'assets/solo/1/solo_27.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_28', name: 'Manzara #28', img: 'assets/solo/1/solo_28.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_29', name: 'Manzara #29', img: 'assets/solo/1/solo_29.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_30', name: 'Manzara #30', img: 'assets/solo/1/solo_30.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_31', name: 'Manzara #31', img: 'assets/solo/1/solo_31.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_32', name: 'Manzara #32', img: 'assets/solo/1/solo_32.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_33', name: 'Manzara #33', img: 'assets/solo/1/solo_33.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_34', name: 'Manzara #34', img: 'assets/solo/1/solo_34.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_35', name: 'Manzara #35', img: 'assets/solo/1/solo_35.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_36', name: 'Manzara #36', img: 'assets/solo/1/solo_36.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_37', name: 'Manzara #37', img: 'assets/solo/1/solo_37.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_38', name: 'Manzara #38', img: 'assets/solo/1/solo_38.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_39', name: 'Manzara #39', img: 'assets/solo/1/solo_39.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_40', name: 'Manzara #40', img: 'assets/solo/1/solo_40.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_41', name: 'Manzara #41', img: 'assets/solo/1/solo_41.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_42', name: 'Manzara #42', img: 'assets/solo/1/solo_42.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_43', name: 'Manzara #43', img: 'assets/solo/1/solo_43.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_44', name: 'Manzara #44', img: 'assets/solo/1/solo_44.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_45', name: 'Manzara #45', img: 'assets/solo/1/solo_45.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_46', name: 'Manzara #46', img: 'assets/solo/1/solo_46.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_47', name: 'Manzara #47', img: 'assets/solo/1/solo_47.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_48', name: 'Manzara #48', img: 'assets/solo/1/solo_48.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_49', name: 'Manzara #49', img: 'assets/solo/1/solo_49.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_50', name: 'Manzara #50', img: 'assets/solo/1/solo_50.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_51', name: 'Manzara #51', img: 'assets/solo/1/solo_51.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_52', name: 'Manzara #52', img: 'assets/solo/1/solo_52.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_53', name: 'Manzara #53', img: 'assets/solo/1/solo_53.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_54', name: 'Manzara #54', img: 'assets/solo/1/solo_54.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_55', name: 'Manzara #55', img: 'assets/solo/1/solo_55.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_56', name: 'Manzara #56', img: 'assets/solo/1/solo_56.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_57', name: 'Manzara #57', img: 'assets/solo/1/solo_57.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_58', name: 'Manzara #58', img: 'assets/solo/1/solo_58.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_59', name: 'Manzara #59', img: 'assets/solo/1/solo_59.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_60', name: 'Manzara #60', img: 'assets/solo/1/solo_60.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_61', name: 'Manzara #61', img: 'assets/solo/1/solo_61.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_62', name: 'Manzara #62', img: 'assets/solo/1/solo_62.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_63', name: 'Manzara #63', img: 'assets/solo/1/solo_63.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_64', name: 'Manzara #64', img: 'assets/solo/1/solo_64.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_65', name: 'Manzara #65', img: 'assets/solo/1/solo_65.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_66', name: 'Manzara #66', img: 'assets/solo/1/solo_66.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_67', name: 'Manzara #67', img: 'assets/solo/1/solo_67.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_68', name: 'Manzara #68', img: 'assets/solo/1/solo_68.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_69', name: 'Manzara #69', img: 'assets/solo/1/solo_69.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_70', name: 'Manzara #70', img: 'assets/solo/1/solo_70.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_71', name: 'Manzara #71', img: 'assets/solo/1/solo_71.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_72', name: 'Manzara #72', img: 'assets/solo/1/solo_72.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_73', name: 'Manzara #73', img: 'assets/solo/1/solo_73.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_74', name: 'Manzara #74', img: 'assets/solo/1/solo_74.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_75', name: 'Manzara #75', img: 'assets/solo/1/solo_75.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_76', name: 'Manzara #76', img: 'assets/solo/1/solo_76.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_77', name: 'Manzara #77', img: 'assets/solo/1/solo_77.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_78', name: 'Manzara #78', img: 'assets/solo/1/solo_78.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_79', name: 'Manzara #79', img: 'assets/solo/1/solo_79.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_80', name: 'Manzara #80', img: 'assets/solo/1/solo_80.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_81', name: 'Manzara #81', img: 'assets/solo/1/solo_81.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_82', name: 'Manzara #82', img: 'assets/solo/1/solo_82.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_83', name: 'Manzara #83', img: 'assets/solo/1/solo_83.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_84', name: 'Manzara #84', img: 'assets/solo/1/solo_84.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_85', name: 'Manzara #85', img: 'assets/solo/1/solo_85.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_86', name: 'Manzara #86', img: 'assets/solo/1/solo_86.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_87', name: 'Manzara #87', img: 'assets/solo/1/solo_87.png', desc: 'Kişisel çalışma alanı manzarası.' },
  { id: 'solo_88', name: 'Manzara #88', img: 'assets/solo/1/solo_88.png', desc: 'Kişisel çalışma alanı manzarası.' },
];

const DEFAULT_ROOMS = {
  'room-1': { id: 'room-1', name: 'Kütüphane 304', topic: 'Vize / Final Hazırlık', theme: 'library', members: {} },
  'room-2': { id: 'room-2', name: 'Gece Loftu', topic: 'Gece Çalışması', theme: 'loft', members: {} },
  'room-3': { id: 'room-3', name: 'Kahve Köşesi', topic: 'Sıcak & Rahat Ortam', theme: 'cafe', members: {} },
  'room-4': { id: 'room-4', name: 'Botanik Sera', topic: 'Ferah & Sakin Odak', theme: 'greenhouse', members: {} }
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.database();

let currentUser = null;
let userId = null;
let userName = 'Kullanıcı';
let userCharacter = localStorage.getItem('masabasi_char') || '';
let totalSeconds = 0;
let isStudying = false;
let activeRoomId = localStorage.getItem('masabasi_room') || 'room-1';
let activeTab = localStorage.getItem('masabasi_tab') || 'active-room';
let activeSoloId = localStorage.getItem('masabasi_solo') || 'solo_01';
let animationsPaused = localStorage.getItem('masabasi_anim_paused') === 'true';
let currentFullscreenStageId = null;

let roomsData = JSON.parse(JSON.stringify(DEFAULT_ROOMS));
let friendRewardsData = {};
let listenersAttached = false;

function charEmoji(c) { return c === 'female' ? '👩‍🎓' : '🧑‍🎓'; }

// Kişi sayısına göre tekil oda görselini döndürür (1..5 arası)
function getRoomOccupancyImage(themeObj, count) {
  const level = Math.max(1, Math.min(5, count || 1));
  return `${themeObj.prefix}_${level}.jpg`;
}

// === TAM EKRAN FLOATING TOP BAR KONTROLLERİ ===
function populateFullscreenSwitcher() {
  const sel = document.getElementById('fs-room-switcher');
  if (!sel) return;
  let opts = '<optgroup label="Grup Odaları (5 Masalık)">';
  Object.values(roomsData).forEach(r => {
    const selected = (activeTab === 'active-room' && r.id === activeRoomId) ? 'selected' : '';
    opts += `<option value="room:${r.id}" ${selected}>${r.name} (${getMembersArray(r).length}/5)</option>`;
  });
  opts += '</optgroup><optgroup label="Bireysel Manzaralar">';
  SOLO_SCENES.forEach(s => {
    const selected = (activeTab === 'solo' && s.id === activeSoloId) ? 'selected' : '';
    opts += `<option value="solo:${s.id}" ${selected}>${s.name}</option>`;
  });
  opts += '</optgroup>';
  sel.innerHTML = opts;
}

function enterFullscreenStage(stageId) {
  exitAllFullscreen(false);
  const el = document.getElementById(stageId);
  if (!el) return;
  el.classList.add('stage-fullscreen');
  currentFullscreenStageId = stageId;
  // Panel removed in v14
  populateFullscreenSwitcher();
  const root = document.documentElement;
  if (!document.fullscreenElement && root.requestFullscreen) {
    root.requestFullscreen().catch(() => {});
  } else if (!document.webkitFullscreenElement && root.webkitRequestFullscreen) {
    root.webkitRequestFullscreen();
  }
}

function exitAllFullscreen(leaveBrowserFs = true) {
  document.querySelectorAll('.stage-fullscreen').forEach(el => el.classList.remove('stage-fullscreen'));
  currentFullscreenStageId = null;
  // Panel removed in v14
  if (leaveBrowserFs && document.fullscreenElement && document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  } else if (leaveBrowserFs && document.webkitFullscreenElement && document.webkitExitFullscreen) {
    document.webkitExitFullscreen();
  }
}

document.addEventListener('fullscreenchange', () => {
  if (!document.fullscreenElement && currentFullscreenStageId) {
    document.querySelectorAll('.stage-fullscreen').forEach(el => el.classList.remove('stage-fullscreen'));
    currentFullscreenStageId = null;
    // Panel removed in v14
  }
});

function fsGoBreak() {
  switchTab('break');
  enterFullscreenStage('break-stage');
}

function fsSwitchScene(val) {
  if (val.startsWith('room:')) {
    const rid = val.replace('room:', '');
    sitInRoom(rid);
    enterFullscreenStage('group-stage');
  } else if (val.startsWith('solo:')) {
    const sid = val.replace('solo:', '');
    activeSoloId = sid;
    localStorage.setItem('masabasi_solo', sid);
    switchTab('solo');
    enterFullscreenStage('solo-stage');
  }
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') exitAllFullscreen();
});

function applyAnimationPreference() {
  document.body.classList.toggle('animations-paused', animationsPaused);
  const icon = animationsPaused ? 'play_circle' : 'pause_circle';
  const label = animationsPaused ? 'Animasyonları Başlat' : 'Animasyonları Durdur';
  ['anim-toggle-icon', 'mobile-anim-icon', 'solo-anim-icon', 'fs-anim-icon'].forEach(id => {
    const el = document.getElementById(id); if (el) el.textContent = icon;
  });
  const mainLbl = document.getElementById('anim-toggle-label'); if (mainLbl) mainLbl.textContent = label;
  const fsLbl = document.getElementById('fs-anim-label'); if (fsLbl) fsLbl.textContent = animationsPaused ? 'Animasyon: Kapalı' : 'Animasyon: Açık';
}

function toggleAnimations() {
  animationsPaused = !animationsPaused;
  localStorage.setItem('masabasi_anim_paused', String(animationsPaused));
  applyAnimationPreference();
  showToast(animationsPaused ? 'Animasyonlar durduruldu.' : 'Animasyonlar başlatıldı!');
}

function openCharModal() { document.getElementById('char-modal').classList.remove('hidden'); }
function closeCharModal() { document.getElementById('char-modal').classList.add('hidden'); }

function selectCharacter(type) {
  userCharacter = type;
  localStorage.setItem('masabasi_char', type);
  if (userId) db.ref(`users/${userId}/character`).set(type);
  closeCharModal();
  render();
  if (!isStudying) toggleStudy();
}

function handleStudyClick() {
  if (!userCharacter) { openCharModal(); return; }
  toggleStudy();
}

function buildSoloOverlayHTML(sceneId) {
  let html = '<div class="absolute inset-0 scene-overlay-ambient"></div>';
  if (sceneId === 'campus') {
    for (let i = 0; i < 16; i++) {
      html += `<span class="absolute w-1.5 h-1.5 rounded-full bg-[#FFE8B6] star-dot" style="left:${(i*6.4)%92+4}%; top:${(i*5.3)%28+10}%; animation-delay:${(i*0.4)%3}s;"></span>`;
    }
  } else if (sceneId === 'bosphorus' || sceneId === 'beach') {
    for (let i = 0; i < 3; i++) {
      html += `<svg viewBox="0 0 36 16" class="absolute left-0 w-7 h-3.5 bird-glide" style="top:${18+i*7}%; animation-delay:${i*5}s;"><path d="M2 10 Q10 2 18 10 Q26 2 34 10" stroke="#3A2D28" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;
    }
  } else if (sceneId === 'rainy') {
    for (let i = 0; i < 28; i++) {
      html += `<span class="absolute top-0 w-[1.5px] h-10 bg-[#D6F6F2]/45 rain-streak" style="left:${(i*3.7)%100}%; animation-delay:${(i*0.11)%1.1}s;"></span>`;
    }
  } else if (sceneId === 'mountain') {
    for (let i = 0; i < 22; i++) {
      html += `<span class="absolute top-0 w-2 h-2 rounded-full bg-white/80 snow-flake" style="left:${(i*4.6)%100}%; animation-delay:${(i*0.35)%6}s;"></span>`;
    }
  } else {
    for (let i = 0; i < 14; i++) {
      html += `<span class="absolute w-1.5 h-1.5 rounded-full bg-[#FFE8B6]/75 dust-mote" style="left:${(i*7.2)%90+5}%; top:${(i*8.1)%60+20}%; animation-delay:${(i*0.6)%5}s;"></span>`;
    }
  }
  html += `<div class="absolute bottom-[28%] left-[56%] w-1.5 h-6 rounded-full bg-white/40 blur-[2px] steam-puff"></div>`;
  return html;
}

function selectSoloScene(id) {
  activeSoloId = id;
  localStorage.setItem('masabasi_solo', id);
  renderSoloTab();
  populateFullscreenSwitcher();
}

function renderSoloTab() {
  const current = SOLO_SCENES.find(s => s.id === activeSoloId) || SOLO_SCENES[0];
  const sel = document.getElementById('solo-scene-select');
  if (sel) sel.innerHTML = SOLO_SCENES.map(s => `<option value="${s.id}" ${s.id === current.id ? 'selected' : ''}>${s.name}</option>`).join('');
  document.getElementById('solo-bg-img').src = current.img;
  document.getElementById('solo-overlay-layer').innerHTML = buildSoloOverlayHTML(current.id);
  document.getElementById('solo-scene-title').textContent = current.name;
  document.getElementById('solo-scene-desc').textContent = current.desc;

  const sIcon = document.getElementById('solo-study-icon');
  const sLabel = document.getElementById('solo-study-label');
  const charBox = document.getElementById('solo-char-overlay');
  if (sIcon && sLabel) {
    sIcon.textContent = isStudying ? 'pause' : 'play_arrow';
    sLabel.textContent = isStudying ? 'Masadan Kalk' : 'Bu Manzarada Çalış';
  }
  if (charBox) {
    charBox.classList.toggle('hidden', !isStudying);
    document.getElementById('solo-char-emoji').textContent = charEmoji(userCharacter);
    document.getElementById('solo-char-text').textContent = `${userName} · ${current.name}`;
  }
}

function moveBreakSpot(spot, leftPct, topPct, label) {
  const av = document.getElementById('break-avatar');
  av.style.left = leftPct + '%'; av.style.top = topPct + '%';
  document.getElementById('break-avatar-bubble').textContent = label;
  document.getElementById('break-avatar-emoji').textContent = charEmoji(userCharacter);
  if (userId) db.ref(`rooms/${activeRoomId}/members/${userId}/breakSpot`).set(spot);
  showToast(label);
}

function toggleLoginButton() {
  const cb = document.getElementById('kvkk-checkbox');
  const btn = document.getElementById('google-login-btn');
  btn.disabled = !cb.checked;
  btn.className = cb.checked
    ? 'w-full py-3 px-4 rounded-full bg-primary-container hover:bg-primary hover:text-on-primary text-on-primary-container font-semibold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer'
    : 'w-full py-3 px-4 rounded-full bg-surface-container-highest text-outline border border-outline-variant font-semibold text-sm flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed';
}

function signInWithGoogle() {
  const errEl = document.getElementById('auth-error-msg');
  if (!document.getElementById('kvkk-checkbox').checked) {
    errEl.textContent = 'Lütfen KVKK aydınlatma metnini onaylayın.'; errEl.classList.remove('hidden'); return;
  }
  auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()).catch(err => {
    errEl.textContent = 'Giriş yapılamadı: ' + (err.message || 'Tekrar deneyin.'); errEl.classList.remove('hidden');
  });
}

function signOutUser() { exitAllFullscreen(); auth.signOut().then(() => showToast('Çıkış yapıldı.')); }

auth.onAuthStateChanged((user) => {
  const authScreen = document.getElementById('auth-screen');
  const appEl = document.getElementById('app');
  if (user) {
    currentUser = user; userId = user.uid; userName = user.displayName || 'Arkadaş';
    authScreen.classList.add('hidden'); appEl.classList.remove('hidden');
    applyAnimationPreference();
    loadUserProfileAndAttachSync(user);
  } else {
    currentUser = null; userId = null; isStudying = false;
    authScreen.classList.remove('hidden'); appEl.classList.add('hidden');
  }
});

function loadUserProfileAndAttachSync(user) {
  const userRef = db.ref(`users/${user.uid}`);
  userRef.once('value').then((snap) => {
    const data = snap.val();
    if (data) {
      userName = data.name || user.displayName || 'Arkadaş';
      totalSeconds = data.totalSeconds || 0;
      if (data.character) { userCharacter = data.character; localStorage.setItem('masabasi_char', data.character); }
    } else {
      userName = user.displayName || 'Arkadaş';
      userRef.set({ name: userName, totalSeconds: 0, unlockedGifts: [], kvkkAcceptedAt: Date.now() });
    }
    render();
  });

  if (!listenersAttached) {
    listenersAttached = true;
    db.ref('.info/connected').on('value', (snap) => {
      const isLive = snap.val() === true;
      const badge = document.getElementById('sync-status-badge');
      const mobileBadge = document.getElementById('mobile-sync-text');
      badge.innerHTML = isLive ? '<span class="w-1.5 h-1.5 rounded-full bg-tertiary"></span> Canlı Bağlı' : '<span class="w-1.5 h-1.5 rounded-full bg-error"></span> Bağlantı Yok';
      badge.className = isLive ? 'text-[11px] text-tertiary flex items-center gap-1' : 'text-[11px] text-error flex items-center gap-1';
      if (mobileBadge) mobileBadge.textContent = isLive ? 'Canlı Bağlı' : 'Bağlantı Yok';
    });
    db.ref('rooms').on('value', (snap) => {
      const val = snap.val();
      if (!val) { db.ref('rooms').set(DEFAULT_ROOMS); }
      else {
        let merged = Object.assign({}, val);
        Object.keys(DEFAULT_ROOMS).forEach(k => { if (!merged[k]) merged[k] = DEFAULT_ROOMS[k]; });
        roomsData = merged;
        let found = null;
        Object.values(roomsData).forEach(r => { if (r.members && userId && r.members[userId] && r.members[userId].active) found = r; });
        isStudying = !!found;
        if (found && activeTab === 'active-room') activeRoomId = found.id;
        render();
      }
    });
    db.ref('friendRewards').on('value', (snap) => { friendRewardsData = snap.val() || {}; render(); });
  }
  switchTab(activeTab);
}

function saveUserProgress(newTotalSeconds) {
  if (!userId) return;
  totalSeconds = Math.floor(newTotalSeconds);
  db.ref(`users/${userId}`).update({ name: userName, totalSeconds, character: userCharacter, unlockedGifts: getUnlockedGifts(totalSeconds).map(g => g.id), updatedAt: Date.now() });
}

function getMemberSeconds(m) {
  if (!m) return 0;
  let sec = m.baseSeconds || 0;
  if (m.active && m.startedAt) sec += Math.min(Math.max(0, Math.floor((Date.now() - m.startedAt) / 1000)), MAX_SESSION_SECONDS);
  return sec;
}

function formatHMS(sec) {
  const s = Math.floor(sec);
  return `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.remove('opacity-0');
  setTimeout(() => t.classList.add('opacity-0'), 2400);
}

function getUnlockedGifts(seconds) { return GIFTS.filter(g => seconds >= g.hours * 3600); }
function getActiveRoom() { return roomsData[activeRoomId] || Object.values(roomsData)[0] || DEFAULT_ROOMS['room-1']; }
function getRoomTheme(room) { return ROOM_THEMES[room.theme] || ROOM_THEMES.library; }
function getMembersArray(room) { return room && room.members ? Object.values(room.members) : []; }

function switchTab(tab) {
  activeTab = tab; localStorage.setItem('masabasi_tab', activeTab);
  ['rooms', 'active-room', 'solo', 'break', 'rewards'].forEach(t => {
    const sec = document.getElementById(`tab-${t}`); if (sec) sec.classList.toggle('hidden', t !== tab);
    const dBtn = document.getElementById(`nav-${t}`);
    if (dBtn) dBtn.className = t === tab
      ? 'nav-btn w-full px-4 py-2.5 rounded-xl bg-surface-container-high border border-outline-variant flex items-center justify-between text-sm font-semibold text-on-surface'
      : 'nav-btn w-full px-4 py-2.5 rounded-xl bg-transparent border border-transparent hover:bg-surface-container flex items-center justify-between text-sm font-semibold text-on-surface-variant transition-colors';
    const mBtn = document.getElementById(`mnav-${t}`);
    if (mBtn) mBtn.className = t === tab ? 'mnav-btn flex flex-col items-center py-1.5 rounded-xl bg-surface-container-high text-primary' : 'mnav-btn flex flex-col items-center py-1.5 rounded-xl text-on-surface-variant';
  });
  if (tab === 'solo') renderSoloTab();
  render();
}

function findFirstEmptySeat(members) {
  const used = new Set(Object.values(members || {}).map(m => typeof m.deskIndex === 'number' ? m.deskIndex : -1));
  for (let i = 0; i < MAX_DESKS_PER_ROOM; i++) {
    if (!used.has(i)) return i;
  }
  return -1;
}

function sitAtSpecificDesk(deskIndex) {
  if (!userId) return;
  if (!userCharacter) { openCharModal(); return; }
  const room = getActiveRoom();
  const members = room.members || {};
  const occupant = Object.values(members).find(m => m.deskIndex === deskIndex && m.id !== userId);
  if (occupant) {
    showToast(`Masa #${deskIndex + 1} şu an ${occupant.name} tarafından dolu!`);
    return;
  }
  const mySeat = members[userId];
  const baseSec = mySeat ? getMemberSeconds(mySeat) : totalSeconds;
  const started = (mySeat && mySeat.active && mySeat.startedAt) ? mySeat.startedAt : Date.now();
  isStudying = true;
  db.ref(`rooms/${room.id}/members/${userId}`).set({
    id: userId,
    name: userName,
    character: userCharacter || 'male',
    deskIndex: deskIndex,
    baseSeconds: baseSec,
    startedAt: started,
    active: true,
    note: 'Odaklanıyor'
  });
  showToast(`${room.name} · Masa #${deskIndex + 1} seçildi!`);
  render();
}

function toggleStudy(preferredDeskIndex = null) {
  if (!userId) return;
  const room = getActiveRoom();
  const members = room.members || {};
  const mySeat = members[userId];
  if (!isStudying) {
    if (!mySeat && Object.keys(members).length >= MAX_DESKS_PER_ROOM) { showToast('Bu oda dolu (maks. 5 masa)!'); return; }
    let targetDesk = (typeof preferredDeskIndex === 'number') ? preferredDeskIndex : findFirstEmptySeat(members);
    if (targetDesk === -1) { showToast('Boş masa kalmadı!'); return; }
    isStudying = true;
    db.ref(`rooms/${room.id}/members/${userId}`).set({
      id: userId, name: userName, character: userCharacter || 'male', deskIndex: targetDesk, baseSeconds: totalSeconds, startedAt: Date.now(), active: true, note: 'Odaklanıyor'
    });
    showToast(`${room.name} odasında Masa #${targetDesk + 1} doldu!`);
  } else {
    isStudying = false;
    saveUserProgress(mySeat ? getMemberSeconds(mySeat) : totalSeconds);
    db.ref(`rooms/${room.id}/members/${userId}`).remove();
    showToast('Masadan kalktın. Süren kaydedildi.');
  }
  if (activeTab === 'solo') renderSoloTab();
  render();
}

function sitInRoom(roomId) {
  if (activeRoomId !== roomId) {
    if (isStudying) {
      const oldRoom = getActiveRoom();
      if (oldRoom && oldRoom.members && oldRoom.members[userId]) saveUserProgress(getMemberSeconds(oldRoom.members[userId]));
      db.ref(`rooms/${activeRoomId}/members/${userId}`).remove();
      isStudying = false;
    }
    activeRoomId = roomId;
    localStorage.setItem('masabasi_room', activeRoomId);
  }
  switchTab('active-room');
}

function createNewRoom() {
  const name = prompt('Yeni oda adı:', 'Final Kampı');
  if (!name || !name.trim()) return;
  const themeChoice = prompt('Oda tipi seç (library, loft, cafe, greenhouse):', 'loft');
  const validTheme = ROOM_THEMES[themeChoice] ? themeChoice : 'library';
  const newId = 'room-' + Date.now();
  db.ref(`rooms/${newId}`).set({ id: newId, name: name.trim(), topic: 'Özel Arkadaş Odası', theme: validTheme, members: {} });
  sitInRoom(newId);
}

function changeUserName() {
  const n = prompt('Arkadaşlarının seni hangi isimle görmesini istersin?', userName);
  if (!n || !n.trim()) return;
  userName = n.trim(); saveUserProgress(totalSeconds);
  if (isStudying) db.ref(`rooms/${getActiveRoom().id}/members/${userId}/name`).set(userName);
  render();
}

function addCustomFriendReward() {
  const title = prompt('Arkadaş ödülü (örn: Haftalık 10 Saat: Kahve Benden):');
  if (!title) return;
  const hrs = parseFloat(prompt('Hedef saat:', '10')) || 10;
  const id = 'fr-' + Date.now();
  db.ref(`friendRewards/${id}`).set({ id, author: userName, title: title.trim(), targetHours: hrs, note: 'Grup içi özel ödül' });
}

function copyInviteLink() {
  if (navigator.clipboard) navigator.clipboard.writeText(window.location.href).catch(() => {});
  document.querySelectorAll('.invite-label').forEach(el => el.textContent = 'Kopyalandı!');
  showToast('Özel davet linki kopyalandı!');
  setTimeout(() => document.querySelectorAll('.invite-label').forEach(el => el.textContent = 'Daveti Kopyala'), 2000);
}

function render() {
  if (!userId) return;
  const room = getActiveRoom();
  const themeObj = getRoomTheme(room);
  const membersArr = getMembersArray(room);
  const mySeat = room.members ? room.members[userId] : null;
  const displayTotalSec = isStudying && mySeat ? getMemberSeconds(mySeat) : totalSeconds;

  const formattedTime = formatHMS(displayTotalSec);
  document.getElementById('user-display-name').textContent = userName;
  document.getElementById('user-char-badge').textContent = charEmoji(userCharacter);
  document.getElementById('mobile-char-icon').textContent = charEmoji(userCharacter);
  document.getElementById('break-avatar-emoji').textContent = charEmoji(userCharacter);
  document.getElementById('topbar-total-time').textContent = formattedTime;
  const st = document.getElementById('solo-live-timer'); if (st) st.textContent = formattedTime;
  const sd = document.getElementById('solo-live-dot'); if (sd) sd.className = isStudying ? 'w-2 h-2 rounded-full bg-tertiary' : 'w-2 h-2 rounded-full bg-outline';

  // Floating Top Bar canlı verileri
  const fsTimer = document.getElementById('fs-timer'); if (fsTimer) fsTimer.textContent = formattedTime;
  const fsChar = document.getElementById('fs-char-emoji'); if (fsChar) fsChar.textContent = charEmoji(userCharacter);
  const fsName = document.getElementById('fs-user-name'); if (fsName) fsName.textContent = userName;
  if (currentFullscreenStageId) populateFullscreenSwitcher();

  document.getElementById('global-study-icon').textContent = isStudying ? 'pause' : 'play_arrow';
  document.getElementById('global-study-label').textContent = isStudying ? 'Masadan Kalk' : 'Masaya Otur';

  const unlocked = getUnlockedGifts(displayTotalSec);
  const nextGift = GIFTS.find(g => displayTotalSec < g.hours * 3600);
  document.getElementById('sidebar-reward-count').textContent = `${unlocked.length}/${GIFTS.length}`;
  document.getElementById('sidebar-room-name').textContent = room.name;
  document.getElementById('sidebar-room-count').textContent = `${membersArr.length}/5`;

  document.getElementById('sidebar-online-list').innerHTML = membersArr.length > 0
    ? membersArr.map(m => `<li class="flex items-center justify-between px-2 py-1.5 rounded-lg bg-surface-container/50"><span class="text-sm truncate">${charEmoji(m.character)} ${m.name}</span><span class="font-mono text-xs text-tertiary tabular-nums">${(getMemberSeconds(m)/3600).toFixed(1)} sa</span></li>`).join('')
    : '<li class="text-xs text-outline px-2 py-1">Şu an çalışan kimse yok</li>';

  document.getElementById('rooms-grid').innerHTML = Object.values(roomsData).map(r => {
    const rt = getRoomTheme(r);
    const rMembers = getMembersArray(r);
    const cardImg = getRoomOccupancyImage(rt, rMembers.length);
    return `
      <article class="rounded-3xl bg-surface-container border ${r.id === activeRoomId ? 'border-primary-container' : 'border-outline-variant'} overflow-hidden flex flex-col">
        <div class="relative h-40">
          <img src="${cardImg}" alt="${r.name}" class="w-full h-full object-cover" />
          <div class="absolute inset-0 bg-gradient-to-t from-[#241E1D] via-transparent to-transparent"></div>
          <span class="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-black/70 text-tertiary border border-white/10">${rMembers.length}/5 Masa</span>
        </div>
        <div class="p-5 flex items-center justify-between gap-3">
          <div>
            <h3 class="font-headline font-bold text-lg">${rt.emoji} ${r.name}</h3>
            <p class="text-xs text-on-surface-variant mt-0.5">${rt.desc}</p>
          </div>
          <button onclick="sitInRoom('${r.id}')" class="px-4 py-1.5 rounded-full text-xs font-semibold bg-primary-container text-on-primary-container shrink-0">Katıl</button>
        </div>
      </article>`;
  }).join('');

  // AKTİF GRUP ODASI: Kişi sayısına göre tekil yüksek kaliteli görseli otomatik yükler!
  document.getElementById('room-bg-img').src = getRoomOccupancyImage(themeObj, membersArr.length);
  document.getElementById('room-theme-emoji').textContent = themeObj.emoji;
  document.getElementById('room-title').textContent = room.name;
  document.getElementById('room-theme-desc').textContent = themeObj.desc;
  document.getElementById('room-capacity-badge').textContent = `${membersArr.length} / 5 Masa`;

  // Her kullanıcıyı seçtiği deskIndex'e yerleştir; deskIndex yoksa ilk boş slota ata
  const seatedByDesk = [null, null, null, null, null];
  membersArr.forEach(m => {
    if (typeof m.deskIndex === 'number' && m.deskIndex >= 0 && m.deskIndex < MAX_DESKS_PER_ROOM && !seatedByDesk[m.deskIndex]) {
      seatedByDesk[m.deskIndex] = m;
    }
  });
  membersArr.forEach(m => {
    if (!seatedByDesk.includes(m)) {
      const emptyIdx = seatedByDesk.indexOf(null);
      if (emptyIdx !== -1) seatedByDesk[emptyIdx] = m;
    }
  });

  let hotspotsHtml = '';
  for (let i = 0; i < MAX_DESKS_PER_ROOM; i++) {
    const pos = DESK_POSITIONS[i];
    const member = seatedByDesk[i];
    if (member) {
      const isMe = member.id === userId;
      hotspotsHtml += `
        <div class="desk-hotspot-filled absolute -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-2xl flex items-center gap-2 animate-fade-in" style="left:${pos.left}%; top:${pos.top}%;">
          <span class="text-2xl leading-none">${charEmoji(member.character)}</span>
          <div class="leading-tight">
            <span class="text-xs font-bold block text-white">${member.name}${isMe ? ' (Sen)' : ''}</span>
            <span class="text-[10px] font-mono text-tertiary tabular-nums">${formatHMS(getMemberSeconds(member))}</span>
          </div>
        </div>`;
    } else {
      hotspotsHtml += `
        <button onclick="sitAtSpecificDesk(${i})" class="desk-hotspot-empty absolute -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-full text-[11px] font-semibold transition-all" style="left:${pos.left}%; top:${pos.top}%;">
          Masa #${i+1} Boş · Otur
        </button>`;
    }
  }
  document.getElementById('room-desk-hotspots').innerHTML = hotspotsHtml;

  document.getElementById('rewards-total-time').textContent = formattedTime;
  document.getElementById('rewards-unlocked-ratio').textContent = `${unlocked.length} / ${GIFTS.length}`;
  document.getElementById('rewards-next-text').textContent = nextGift ? `${nextGift.name} (${Math.max(0, (nextGift.hours - displayTotalSec / 3600)).toFixed(1)} sa kaldı)` : 'Hepsi açıldı!';

  document.getElementById('gifts-grid').innerHTML = GIFTS.map(g => {
    const isU = displayTotalSec >= g.hours * 3600;
    return `<article class="rounded-2xl ${isU ? 'bg-surface-container border-secondary glow-gift' : 'bg-surface-container-low border-outline-variant'} border p-5 flex flex-col gap-3">
      <div class="flex items-center justify-between"><span class="material-symbols-outlined text-2xl ${isU ? 'text-secondary' : 'text-outline'}">${g.icon}</span><span class="text-xs font-mono">${isU ? 'Açıldı' : g.hours + ' sa'}</span></div>
      <h4 class="font-headline font-semibold text-base">${g.name}</h4><p class="text-xs text-on-surface-variant">${g.desc}</p>
    </article>`;
  }).join('');

  const rArr = Object.values(friendRewardsData);
  document.getElementById('friend-rewards-grid').innerHTML = rArr.length > 0
    ? rArr.map(fr => `<article class="rounded-2xl bg-surface-container border border-outline-variant p-4 flex items-center justify-between"><div><h4 class="font-headline font-semibold text-sm">${fr.title}</h4><p class="text-xs text-on-surface-variant">${fr.author} ekledi</p></div><span class="font-mono text-xs text-secondary">${(displayTotalSec/3600).toFixed(1)} / ${fr.targetHours} sa</span></article>`).join('')
    : '<p class="text-xs text-outline">Henüz özel arkadaş ödülü eklenmedi.</p>';
}


// === POMODORO & 5 SAAT OTOMATİK OTURUM KORUMASI ===
let pomoMode = 'free'; // 'free' | '25' | '50'
let pomoRemainingSec = 0;
let pomoIsBreak = false;

function setPomodoroMode(mode) {
  pomoMode = mode;
  pomoIsBreak = false;
  const mainSel = document.getElementById('pomo-mode-select');
  const fsSel = document.getElementById('fs-pomo-mode');
  if (mainSel) mainSel.value = mode;
  if (fsSel) fsSel.value = mode;

  if (mode === '25') pomoRemainingSec = 25 * 60;
  else if (mode === '50') pomoRemainingSec = 50 * 60;
  else pomoRemainingSec = 0;

  updatePomodoroUI();
  showToast(mode === 'free' ? 'Serbest sayaç moduna geçildi.' : `${mode} dk odak modu ayarlandı.`);
}

function formatMS(sec) {
  const s = Math.max(0, Math.floor(sec));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

function updatePomodoroUI() {
  const mainLbl = document.getElementById('pomo-clock-label');
  const fsLbl = document.getElementById('fs-pomo-clock');
  const show = pomoMode !== 'free';
  const text = (pomoIsBreak ? 'MOLA ' : '') + formatMS(pomoRemainingSec);
  if (mainLbl) { mainLbl.classList.toggle('hidden', !show); mainLbl.textContent = text; }
  if (fsLbl) { fsLbl.classList.toggle('hidden', !show); fsLbl.textContent = text; }
}

function tickPomodoro() {
  if (!isStudying || pomoMode === 'free') return;
  if (pomoRemainingSec > 0) {
    pomoRemainingSec--;
    updatePomodoroUI();
  } else {
    if (!pomoIsBreak) {
      pomoIsBreak = true;
      pomoRemainingSec = pomoMode === '25' ? 5 * 60 : 10 * 60;
      showToast('Odak süresi bitti! Mola zamanı ☕');
    } else {
      pomoIsBreak = false;
      pomoRemainingSec = pomoMode === '25' ? 25 * 60 : 50 * 60;
      showToast('Mola bitti! Yeni odak turu başladı 🎯');
    }
    updatePomodoroUI();
  }
}

function enforceFiveHourKick() {
  if (!userId) return;
  Object.values(roomsData).forEach(r => {
    if (!r.members) return;
    Object.values(r.members).forEach(m => {
      if (m.active && m.startedAt) {
        const elapsed = Math.floor((Date.now() - m.startedAt) / 1000);
        if (elapsed >= MAX_SESSION_SECONDS) {
          // 5 saat aralıksız devam ettiyse Firebase'den anında sil (diğer kullanıcılar göremesin)
          db.ref(`rooms/${r.id}/members/${m.id}`).remove();
          if (m.id === userId) {
            isStudying = false;
            showToast('5 saatlik aralıksız sınır aşıldı: oturum sıfırlandı ve odadan çıkarıldın.');
          }
        }
      }
    });
  });
}

setInterval(() => {
  if (userId) {
    enforceFiveHourKick();
    tickPomodoro();
    if (isStudying || getMembersArray(getActiveRoom()).some(m => m.active)) render();
  }
}, 1000);


// === v15: POMODORO BAŞLAT/DURAKLAT/SIFIRLA, KRONOMETRE & TELEFON YÖN SENKRONİZASYONU ===
let pomoRunning = false;
let stopwatchSec = 0;
let stopwatchRunning = false;

function getSoloOrientationImg(scene) {
  if (!scene) return '';
  const isPortrait = window.matchMedia && window.matchMedia('(orientation: portrait)').matches;
  if (isPortrait && scene.imgPortrait) return scene.imgPortrait;
  if (!isPortrait && scene.imgLandscape) return scene.imgLandscape;
  return scene.img || scene.imgLandscape || scene.imgPortrait || '';
}

function syncOrientationImages() {
  const soloImg = document.getElementById('solo-stage-img');
  if (soloImg && typeof SOLO_SCENES !== 'undefined') {
    const current = SOLO_SCENES.find(s => s.id === (window.activeSoloId || localStorage.getItem('masabasi_solo') || 'mardin'));
    if (current) {
      const targetSrc = getSoloOrientationImg(current);
      if (soloImg.getAttribute('src') !== targetSrc) {
        soloImg.setAttribute('src', targetSrc);
      }
    }
  }
}

window.addEventListener('orientationchange', () => setTimeout(syncOrientationImages, 120));
window.addEventListener('resize', syncOrientationImages);

function togglePomoTimer() {
  if (pomoMode === 'free') {
    stopwatchRunning = !stopwatchRunning;
    updateDeskClockUI();
    showToast(stopwatchRunning ? 'Kronometre başlatıldı.' : 'Kronometre duraklatıldı.');
    return;
  }
  pomoRunning = !pomoRunning;
  updateDeskClockUI();
  showToast(pomoRunning ? 'Pomodoro başlatıldı.' : 'Pomodoro duraklatıldı.');
}

function resetPomoOrStopwatch() {
  if (pomoMode === 'free') {
    stopwatchRunning = false;
    stopwatchSec = 0;
    showToast('Kronometre sıfırlandı.');
  } else {
    pomoRunning = false;
    pomoIsBreak = false;
    pomoRemainingSec = pomoMode === '25' ? 25 * 60 : 50 * 60;
    showToast('Pomodoro sıfırlandı.');
  }
  updateDeskClockUI();
  if (typeof updatePomodoroUI === 'function') updatePomodoroUI();
}

function updateDeskClockUI() {
  const timeEl = document.getElementById('desk-clock-time');
  const modeEl = document.getElementById('desk-clock-mode');
  const btnEl = document.getElementById('desk-clock-toggle-btn');
  if (!timeEl) return;

  if (pomoMode === 'free') {
    if (modeEl) modeEl.textContent = 'KRONOMETRE';
    timeEl.textContent = typeof formatHMS === 'function' ? formatHMS(stopwatchSec) : '00:00:00';
    if (btnEl) btnEl.textContent = stopwatchRunning ? 'Duraklat' : 'Başlat';
  } else {
    if (modeEl) modeEl.textContent = pomoIsBreak ? 'MOLA' : `POMODORO ${pomoMode} DK`;
    timeEl.textContent = typeof formatMS === 'function' ? formatMS(pomoRemainingSec) : '25:00';
    if (btnEl) btnEl.textContent = pomoRunning ? 'Duraklat' : 'Başlat';
  }
}

setInterval(() => {
  if (pomoMode === 'free' && stopwatchRunning) {
    stopwatchSec++;
    updateDeskClockUI();
  } else if (pomoMode !== 'free' && pomoRunning) {
    if (pomoRemainingSec > 0) {
      pomoRemainingSec--;
      updateDeskClockUI();
    } else {
      pomoIsBreak = !pomoIsBreak;
      pomoRemainingSec = pomoIsBreak ? (pomoMode === '25' ? 5 * 60 : 10 * 60) : (pomoMode === '25' ? 25 * 60 : 50 * 60);
      showToast(pomoIsBreak ? 'Odak süresi bitti! Mola zamanı ☕' : 'Mola bitti! Yeni odak turu başladı 🎯');
      updateDeskClockUI();
    }
  }
}, 1000);


const GROUP_GALLERY_IMAGES = [
  { id: 'group_01', img: 'assets/group/1/group_01.png' },
  { id: 'group_02', img: 'assets/group/1/group_02.png' },
  { id: 'group_03', img: 'assets/group/1/group_03.png' },
  { id: 'group_04', img: 'assets/group/1/group_04.png' },
  { id: 'group_05', img: 'assets/group/1/group_05.png' },
  { id: 'group_06', img: 'assets/group/1/group_06.png' },
  { id: 'group_07', img: 'assets/group/1/group_07.png' },
  { id: 'group_08', img: 'assets/group/1/group_08.png' },
  { id: 'group_09', img: 'assets/group/1/group_09.png' },
  { id: 'group_10', img: 'assets/group/1/group_10.png' },
  { id: 'group_11', img: 'assets/group/1/group_11.png' },
  { id: 'group_12', img: 'assets/group/1/group_12.png' },
  { id: 'group_13', img: 'assets/group/1/group_13.png' },
  { id: 'group_14', img: 'assets/group/1/group_14.png' },
  { id: 'group_15', img: 'assets/group/1/group_15.png' },
  { id: 'group_16', img: 'assets/group/1/group_16.png' },
  { id: 'group_17', img: 'assets/group/1/group_17.png' },
  { id: 'group_18', img: 'assets/group/1/group_18.png' },
  { id: 'group_19', img: 'assets/group/1/group_19.png' },
  { id: 'group_20', img: 'assets/group/1/group_20.png' },
  { id: 'group_21', img: 'assets/group/1/group_21.png' },
  { id: 'group_22', img: 'assets/group/1/group_22.png' },
  { id: 'group_23', img: 'assets/group/1/group_23.png' },
  { id: 'group_24', img: 'assets/group/1/group_24.png' },
  { id: 'group_25', img: 'assets/group/1/group_25.png' },
];