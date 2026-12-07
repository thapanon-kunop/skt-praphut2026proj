interface Member {
  name: string;
  /** Path relative to the site root, served from /public (e.g. members/member-1.jpg). Falls back to a silhouette if missing. */
  photo: string;
}

// TODO(owner): replace with the real names and photo files.
const MEMBERS: readonly Member[] = [
  { name: 'สมาชิกคนที่ 1', photo: 'members/member-1.jpg' },
  { name: 'สมาชิกคนที่ 2', photo: 'members/member-2.jpg' },
  { name: 'สมาชิกคนที่ 3', photo: 'members/member-3.jpg' },
  { name: 'สมาชิกคนที่ 4', photo: 'members/member-4.jpg' },
  { name: 'สมาชิกคนที่ 5', photo: 'members/member-5.jpg' },
  { name: 'สมาชิกคนที่ 6', photo: 'members/member-6.jpg' },
  { name: 'สมาชิกคนที่ 7', photo: 'members/member-7.jpg' }
];

const SILHOUETTE_SVG =
  '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="w-7 h-7 text-gold-deep opacity-75">' +
  '<circle cx="12" cy="8" r="4.2"/><path d="M3.5 21c0-4.7 3.8-7.5 8.5-7.5s8.5 2.8 8.5 7.5z"/></svg>';

function createMemberRow(member: Member, index: number): HTMLLIElement {
  const li = document.createElement('li');
  li.className = 'reveal-on-scroll group border-b border-line-soft last:border-b-0';
  li.style.setProperty('--d', `${index * 80}ms`);

  // Scrollable inner track: if photo + name + lines are wider than the
  // row (a long name, a narrow phone), this slides horizontally instead
  // of wrapping or overflowing the page.
  const track = document.createElement('div');
  track.className =
    'member-scroll flex items-center gap-5 py-5 overflow-x-auto overscroll-x-contain scroll-smooth';
  track.tabIndex = 0;
  track.setAttribute('aria-label', `เลื่อนดูข้อมูลของ${member.name}`);

  // [ photo ] — name ----------------------
  const photoBox = document.createElement('div');
  photoBox.className =
    'relative w-16 h-16 shrink-0 overflow-hidden border border-line bg-bg-card grid place-items-center transition-colors duration-300 group-hover:border-gold/50';
  photoBox.innerHTML = SILHOUETTE_SVG;

  const img = new Image();
  img.alt = `ภาพของ${member.name}`;
  img.className = 'w-full h-full object-cover saturate-90';
  img.addEventListener('load', () => {
    photoBox.replaceChildren(img);
  });
  img.src = member.photo; // if the file is missing, the silhouette stays

  const name = document.createElement('h3');
  name.className = 'shrink-0 font-serif-th font-medium text-base text-ink whitespace-nowrap';
  name.textContent = member.name;

  const trailingLine = document.createElement('span');
  trailingLine.className = 'h-px flex-1 bg-line-soft transition-colors duration-300 group-hover:bg-gold/40';
  trailingLine.setAttribute('aria-hidden', 'true');

  track.append(photoBox, name, trailingLine);
  li.append(track);
  return li;
}

function renderMembers(): void {
  const grid = document.getElementById('member-grid');
  if (!grid) return;
  grid.replaceChildren(...MEMBERS.map(createMemberRow));
}

function setupScrollReveal(): void {
  const targets = document.querySelectorAll<HTMLElement>('.reveal-on-scroll');
  if (!('IntersectionObserver' in window)) {
    targets.forEach((t) => t.classList.add('visible'));
    return;
  }
  document.documentElement.classList.add('js-ready');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  targets.forEach((t) => observer.observe(t));
}

renderMembers();
setupScrollReveal();