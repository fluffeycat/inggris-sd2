/**
 * 10 Interactive Kid-Friendly Object Mini-Games for Grade 2 SD (Units 1-10)
 */
const ChapterGames = (() => {
  function renderGame(container, chapter, onEarnStar) {
    container.innerHTML = '';
    switch (chapter.game.type) {
      case 'fruit_liker': return renderFruitLiker(container, onEarnStar);
      case 'family_fruit_party': return renderFamilyFruitParty(container, onEarnStar);
      case 'singular_plural_box': return renderSingularPlural(container, onEarnStar);
      case 'bookshelf_counter': return renderBookshelfCounter(container, onEarnStar);
      case 'preposition_room': return renderPrepositionRoom(container, onEarnStar);
      case 'family_owner_card': return renderFamilyOwnerCard(container, onEarnStar);
      case 'size_height_lab': return renderSizeHeightLab(container, onEarnStar);
      case 'zoo_safari': return renderZooSafari(container, onEarnStar);
      case 'animal_body_inspector': return renderBodyInspector(container, onEarnStar);
      case 'picnic_feeder': return renderPicnicFeeder(container, onEarnStar);
      default: container.innerHTML = '<p>Ayo bermain!</p>';
    }
  }

  // UNIT 1: Fruit Stand (Do you like...? Yes/No)
  function renderFruitLiker(container, onEarnStar) {
    const fruits = [
      { id: 'apple', name: 'apple', icon: 'fruit_apple', liked: true },
      { id: 'banana', name: 'banana', icon: 'fruit_banana', liked: false },
      { id: 'watermelon', name: 'watermelon', icon: 'fruit_watermelon', liked: true },
      { id: 'orange', name: 'orange', icon: 'fruit_orange', liked: true },
      { id: 'mango', name: 'mango', icon: 'fruit_mango', liked: false },
      { id: 'strawberry', name: 'strawberry', icon: 'fruit_strawberry', liked: true }
    ];
    let clicks = 0;

    function draw() {
      container.innerHTML = `
        <div class="object-play-grid">
          ${fruits.map((f, i) => `
            <button class="play-obj-card" data-idx="${i}">
              ${CuteSVG.get(f.icon)}
              <span>${f.name.toUpperCase()}</span>
              <span class="like-toggle-badge ${f.liked ? 'like-yes' : 'like-no'}">
                ${f.liked ? '❤️ I like!' : "🙅 Don't like"}
              </span>
            </button>
          `).join('')}
        </div>
        <div class="game-status" id="u1-status">Ketuk buah untuk ubah Suka / Tidak Suka! (${Math.min(clicks, 4)}/4)</div>
      `;
      container.querySelectorAll('.play-obj-card').forEach(btn => {
        btn.addEventListener('click', () => {
          const f = fruits[Number(btn.dataset.idx)];
          f.liked = !f.liked;
          clicks++;
          const sentence = f.liked ? `Yes, I do. I like ${f.name}!` : `No, I do not like ${f.name}.`;
          BookAudio.playPop();
          BookAudio.speak(sentence);
          draw();
          if (clicks >= 4) {
            container.querySelector('#u1-status').textContent = `🎉 "${sentence}" (+1 Bintang!)`;
            onEarnStar();
          } else {
            container.querySelector('#u1-status').textContent = `🔊 "${sentence}" (${clicks}/4)`;
          }
        });
      });
    }
    draw();
  }

  // UNIT 2: Family Fruit Party
  function renderFamilyFruitParty(container, onEarnStar) {
    const members = [
      { id: 'father', label: 'My father', pronoun: 'he', icon: 'fam_father' },
      { id: 'mother', label: 'My mother', pronoun: 'she', icon: 'fam_mother' },
      { id: 'grandfather', label: 'My grandfather', pronoun: 'he', icon: 'fam_grandpa' },
      { id: 'grandmother', label: 'My grandmother', pronoun: 'she', icon: 'fam_grandma' }
    ];
    const fruits = [
      { id: 'watermelon', label: 'watermelon', icon: 'fruit_watermelon' },
      { id: 'apple', label: 'apple', icon: 'fruit_apple' },
      { id: 'banana', label: 'banana', icon: 'fruit_banana' },
      { id: 'orange', label: 'orange', icon: 'fruit_orange' }
    ];
    let selM = members[0];
    let tried = 0;

    container.innerHTML = `
      <div class="game-btn-row" style="margin-top:0;margin-bottom:14px;">
        ${members.map(m => `<button class="play-pill-btn ${m.id === selM.id ? 'active' : ''}" data-mid="${m.id}">${m.label}</button>`).join('')}
      </div>
      <div class="object-play-grid">
        ${fruits.map(f => `
          <button class="play-obj-card" data-fid="${f.id}">
            ${CuteSVG.get(f.icon)}
            <span>${f.label}</span>
          </button>
        `).join('')}
      </div>
      <div class="game-status" id="u2-status">Pilih anggota keluarga lalu ketuk buah favoritnya! (0/3)</div>
    `;

    container.querySelectorAll('.play-pill-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('.play-pill-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selM = members.find(m => m.id === btn.dataset.mid);
        BookAudio.playPop();
      });
    });

    container.querySelectorAll('.play-obj-card').forEach(card => {
      card.addEventListener('click', () => {
        const f = fruits.find(x => x.id === card.dataset.fid);
        const sent = `${selM.label} likes ${f.label}!`;
        tried++;
        BookAudio.playCorrect();
        BookAudio.speak(sent);
        const st = container.querySelector('#u2-status');
        if (tried >= 3) {
          st.textContent = `🎉 "${sent}" (+1 Bintang!)`;
          onEarnStar();
        } else {
          st.textContent = `🔊 "${sent}" (${tried}/3)`;
        }
      });
    });
  }

  // UNIT 3: Singular vs Plural Desk
  function renderSingularPlural(container, onEarnStar) {
    const items = [
      { id: 'pencil', sg: 'a pencil', pl: 'pencils', icon: 'thing_pencil' },
      { id: 'pen', sg: 'a pen', pl: 'pens', icon: 'thing_pen' },
      { id: 'book', sg: 'a book', pl: 'books', icon: 'thing_book' },
      { id: 'bag', sg: 'a bag', pl: 'bags', icon: 'thing_bag' }
    ];
    const words = ['', 'one', 'two', 'three', 'four', 'five'];
    let cur = items[0];
    let count = 1;
    let changed = 0;

    function render() {
      const sentence = count === 1
        ? `There is ${cur.sg}.`
        : `There are ${words[count]} ${cur.pl}.`;
      let objs = '';
      for (let i = 0; i < count; i++) {
        objs += `<div class="count-obj bounce-pop">${CuteSVG.get(cur.icon)}</div>`;
      }
      container.innerHTML = `
        <div class="game-btn-row" style="margin-top:0;margin-bottom:12px;">
          ${items.map(it => `<button class="play-pill-btn ${it.id === cur.id ? 'active' : ''}" data-iid="${it.id}">${it.pl.toUpperCase()}</button>`).join('')}
        </div>
        <div class="count-controls">
          <button class="big-action-btn secondary" id="sp-minus">➖ Kurangi</button>
          <button class="big-action-btn" id="sp-plus">➕ Tambah</button>
        </div>
        <div class="count-stage">${objs}</div>
        <div class="count-readout"><span class="count-big-word" style="font-size:1.6rem;">${sentence}</span></div>
        <div class="game-status" id="u3-status">Coba ubah jumlah benda antara 1 dan banyak! (${Math.min(changed, 3)}/3)</div>
      `;
      container.querySelectorAll('.play-pill-btn').forEach(b => {
        b.addEventListener('click', () => {
          cur = items.find(x => x.id === b.dataset.iid);
          changed++;
          BookAudio.playPop();
          render();
          BookAudio.speak(count === 1 ? `There is ${cur.sg}.` : `There are ${words[count]} ${cur.pl}.`);
          if (changed >= 3) onEarnStar();
        });
      });
      container.querySelector('#sp-minus').addEventListener('click', () => {
        if (count > 1) { count--; changed++; BookAudio.playPop(); render(); BookAudio.speak(count === 1 ? `There is ${cur.sg}.` : `There are ${words[count]} ${cur.pl}.`); if (changed >= 3) onEarnStar(); }
      });
      container.querySelector('#sp-plus').addEventListener('click', () => {
        if (count < 5) { count++; changed++; BookAudio.playPop(); render(); BookAudio.speak(`There are ${words[count]} ${cur.pl}.`); if (changed >= 3) onEarnStar(); }
      });
    }
    render();
  }

  // UNIT 4: Magic Bookshelf 11-20
  function renderBookshelfCounter(container, onEarnStar) {
    const numWords = {
      11: 'eleven', 12: 'twelve', 13: 'thirteen', 14: 'fourteen', 15: 'fifteen',
      16: 'sixteen', 17: 'seventeen', 18: 'eighteen', 19: 'nineteen', 20: 'twenty'
    };
    let num = 11;
    let item = 'bottle';
    const iconMap = { bottle: 'thing_bottle', box: 'thing_box', book: 'thing_book' };
    const plMap = { bottle: 'bottles', box: 'boxes', book: 'books' };

    function render() {
      let html = '';
      for (let i = 0; i < num; i++) {
        html += `<div style="width:46px;height:46px;">${CuteSVG.get(iconMap[item])}</div>`;
      }
      const sent = `There are ${numWords[num]} ${plMap[item]}!`;
      container.innerHTML = `
        <div class="game-btn-row" style="margin-top:0;margin-bottom:10px;">
          <button class="play-pill-btn ${item === 'bottle' ? 'active' : ''}" data-it="bottle">🍼 Bottles</button>
          <button class="play-pill-btn ${item === 'box' ? 'active' : ''}" data-it="box">📦 Boxes</button>
          <button class="play-pill-btn ${item === 'book' ? 'active' : ''}" data-it="book">📚 Books</button>
        </div>
        <div class="count-controls">
          <button class="big-action-btn secondary" id="c4-minus">➖</button>
          <button class="big-action-btn" id="c4-plus">➕ Tambah (+1)</button>
        </div>
        <div class="count-stage">${html}</div>
        <div class="count-readout">
          <span class="count-big-num">${num}</span>
          <span class="count-big-word" style="font-size:1.5rem;">${sent}</span>
        </div>
        <div class="game-status">Hitung sampai 16 atau 20 untuk mendapatkan bintang!</div>
      `;
      container.querySelectorAll('.play-pill-btn').forEach(b => {
        b.addEventListener('click', () => { item = b.dataset.it; BookAudio.playPop(); render(); BookAudio.speak(`There are ${numWords[num]} ${plMap[item]}`); });
      });
      container.querySelector('#c4-minus').addEventListener('click', () => {
        if (num > 11) { num--; BookAudio.playPop(); render(); BookAudio.speak(`${numWords[num]} ${plMap[item]}`); }
      });
      container.querySelector('#c4-plus').addEventListener('click', () => {
        if (num < 20) {
          num++;
          BookAudio.playPop();
          render();
          BookAudio.speak(`There are ${numWords[num]} ${plMap[item]}`);
          if (num === 16 || num === 20) onEarnStar();
        }
      });
    }
    render();
  }

  // UNIT 5: Preposition Hide & Seek
  function renderPrepositionRoom(container, onEarnStar) {
    const spots = [
      { id: 'on', label: 'ON the table ✏️', icon: 'prep_on', sent: 'There is a pencil on the table.' },
      { id: 'under', label: 'UNDER the table 🖊️', icon: 'prep_under', sent: 'There are two pens under the table.' },
      { id: 'in', label: 'IN my bag 📚', icon: 'prep_in', sent: 'There is a book in my bag.' }
    ];
    let cur = spots[0];
    const seen = new Set(['on']);

    function render() {
      container.innerHTML = `
        <div class="prep-stage">
          <div class="prep-visual bounce-pop">${CuteSVG.get(cur.icon)}</div>
          <div class="sky-en" style="font-size:1.35rem;color:#e64980;">${cur.sent}</div>
        </div>
        <div class="game-btn-row">
          ${spots.map(s => `<button class="play-pill-btn ${s.id === cur.id ? 'active' : ''}" data-sid="${s.id}">${s.label}</button>`).join('')}
        </div>
        <div class="game-status">${seen.size >= 3 ? '🎉 Hebat! Kamu kuasai In, On, Under! (+1 Bintang!)' : `Ketuk semua 3 posisi benda! (${seen.size}/3)`}</div>
      `;
      container.querySelectorAll('.play-pill-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          cur = spots.find(x => x.id === btn.dataset.sid);
          seen.add(cur.id);
          BookAudio.playPop();
          BookAudio.speak(cur.sent);
          render();
          if (seen.size >= 3) onEarnStar();
        });
      });
    }
    render();
  }

  // UNIT 6: Family & Friends Ownership
  function renderFamilyOwnerCard(container, onEarnStar) {
    const people = [
      { id: 'lala', name: 'Lala', role: 'friend', pron: 'She', poss: 'her', icon: 'kid_girl' },
      { id: 'adi', name: 'Adi', role: 'brother', pron: 'He', poss: 'his', icon: 'kid_boy' },
      { id: 'mother', name: 'Mother', role: 'mother', pron: 'She', poss: 'her', icon: 'fam_mother' },
      { id: 'father', name: 'Father', role: 'father', pron: 'He', poss: 'his', icon: 'fam_father' }
    ];
    const items = [
      { id: 'bag', label: 'bag', icon: 'thing_bag' },
      { id: 'book', label: 'book', icon: 'thing_book' },
      { id: 'pen', label: 'pen', icon: 'thing_pen' }
    ];
    let p = people[0];
    let tries = 0;

    container.innerHTML = `
      <div class="game-btn-row" style="margin-top:0;margin-bottom:14px;">
        ${people.map(x => `<button class="play-pill-btn ${x.id === p.id ? 'active' : ''}" data-pid="${x.id}">${x.name} (${x.poss})</button>`).join('')}
      </div>
      <div class="object-play-grid">
        ${items.map(it => `<button class="play-obj-card" data-it="${it.id}">${CuteSVG.get(it.icon)}<span>${it.label}</span></button>`).join('')}
      </div>
      <div class="game-status" id="u6-status">Pilih tokoh lalu ketuk bendanya! (0/3)</div>
    `;

    container.querySelectorAll('.play-pill-btn').forEach(b => {
      b.addEventListener('click', () => {
        container.querySelectorAll('.play-pill-btn').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        p = people.find(x => x.id === b.dataset.pid);
        BookAudio.playPop();
      });
    });

    container.querySelectorAll('.play-obj-card').forEach(card => {
      card.addEventListener('click', () => {
        const it = card.dataset.it;
        const sent = `${p.pron} is ${p.name}. This is ${p.poss} ${it}!`;
        tries++;
        BookAudio.playCorrect();
        BookAudio.speak(sent);
        const st = container.querySelector('#u6-status');
        if (tries >= 3) {
          st.textContent = `🎉 "${sent}" (+1 Bintang!)`;
          onEarnStar();
        } else {
          st.textContent = `🔊 "${sent}" (${tries}/3)`;
        }
      });
    });
  }

  // UNIT 7: Tall / Short / Big / Small Lab
  function renderSizeHeightLab(container, onEarnStar) {
    const modes = [
      { id: 'tall', label: '📏 Tall (Tinggi)', scale: 'scale(1, 1.28)', icon: 'adj_tall', sent: 'He is Hikam. He is tall!' },
      { id: 'short', label: '🧒 Short (Pendek)', scale: 'scale(1, 0.78)', icon: 'adj_short', sent: 'He is Adi. He is short!' },
      { id: 'big', label: '🐘 Big (Besar)', scale: 'scale(1.25)', icon: 'adj_big', sent: 'Your mother is big!' },
      { id: 'small', label: '🐭 Small (Kecil)', scale: 'scale(0.68)', icon: 'adj_small', sent: 'My little cat is small!' }
    ];
    let cur = modes[0];
    const seen = new Set(['tall']);

    function render() {
      container.innerHTML = `
        <div class="size-stage">
          <div class="size-char" style="transform:${cur.scale}; width:110px;">
            ${CuteSVG.get(cur.icon)}
          </div>
          <div style="text-align:left; max-width:260px;">
            <div class="sky-en" style="font-size:1.45rem; color:#0ca678;">${cur.sent}</div>
          </div>
        </div>
        <div class="game-btn-row">
          ${modes.map(m => `<button class="play-pill-btn ${m.id === cur.id ? 'active' : ''}" data-mid="${m.id}">${m.label}</button>`).join('')}
        </div>
        <div class="game-status">${seen.size >= 4 ? '🎉 Keren! Semua ukuran dicoba! (+1 Bintang!)' : `Ketuk semua 4 ukuran! (${seen.size}/4)`}</div>
      `;
      container.querySelectorAll('.play-pill-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          cur = modes.find(m => m.id === btn.dataset.mid);
          seen.add(cur.id);
          BookAudio.playPop();
          BookAudio.speak(cur.sent);
          render();
          if (seen.size >= 4) onEarnStar();
        });
      });
    }
    render();
  }

  // UNIT 8: Zoo Safari
  function renderZooSafari(container, onEarnStar) {
    const animals = [
      { id: 'lion', name: 'Lion', icon: 'anim_lion', sent: 'There is a lion. It is strong!' },
      { id: 'elephant', name: 'Elephant', icon: 'anim_elephant', sent: 'The elephant is big!' },
      { id: 'cow', name: 'Three Cows', icon: 'anim_cow', sent: 'There are three cows. They are fat!' },
      { id: 'giraffe', name: 'Giraffe', icon: 'anim_giraffe', sent: 'The giraffe is tall!' },
      { id: 'mouse', name: 'Mouse', icon: 'anim_mouse', sent: 'The mouse is small!' }
    ];
    const seen = new Set();

    container.innerHTML = `
      <div class="animal-bubble-bar" id="u8-bubble">Ketuk hewan lucu di bawah untuk berkenalan!</div>
      <div class="object-play-grid">
        ${animals.map(a => `<button class="play-obj-card" data-aid="${a.id}">${CuteSVG.get(a.icon)}<span>${a.name}</span></button>`).join('')}
      </div>
      <div class="game-status" id="u8-status">Temui minimal 4 hewan! (0/4)</div>
    `;
    container.querySelectorAll('.play-obj-card').forEach(card => {
      card.addEventListener('click', () => {
        const a = animals.find(x => x.id === card.dataset.aid);
        seen.add(a.id);
        card.classList.remove('bounce-pop'); void card.offsetWidth; card.classList.add('bounce-pop');
        container.querySelector('#u8-bubble').textContent = `🐾 ${a.sent}`;
        BookAudio.playCorrect();
        BookAudio.speak(a.sent);
        const st = container.querySelector('#u8-status');
        if (seen.size >= 4) {
          st.textContent = `🎉 Kamu sudah menjelajahi kebun binatang! (+1 Bintang!)`;
          onEarnStar();
        } else {
          st.textContent = `Bagus! Temui hewan lain (${seen.size}/4)`;
        }
      });
    });
  }

  // UNIT 9: Animal Body Inspector
  function renderBodyInspector(container, onEarnStar) {
    const cards = [
      { id: 'ears', title: 'Big Ears', icon: 'part_ears', sent: 'It is an elephant. It has big ears!' },
      { id: 'nose', title: 'Long Nose', icon: 'anim_elephant', sent: 'It is an elephant. It has a long nose!' },
      { id: 'legs', title: 'Four Legs', icon: 'part_legs', sent: 'It is a lion. It has four legs!' },
      { id: 'neck', title: 'Long Neck', icon: 'anim_giraffe', sent: 'It is a giraffe. It has a long neck!' }
    ];
    const seen = new Set();
    container.innerHTML = `
      <div class="object-play-grid">
        ${cards.map(c => `<button class="body-part-card" data-cid="${c.id}">${CuteSVG.get(c.icon)}<div style="font-weight:800;margin-top:4px;">${c.title}</div></button>`).join('')}
      </div>
      <div class="game-status" id="u9-status">Ketuk ke-4 bagian tubuh hewan! (0/4)</div>
    `;
    container.querySelectorAll('.body-part-card').forEach(btn => {
      btn.addEventListener('click', () => {
        const c = cards.find(x => x.id === btn.dataset.cid);
        seen.add(c.id);
        btn.classList.remove('bounce-pop'); void btn.offsetWidth; btn.classList.add('bounce-pop');
        BookAudio.playPop();
        BookAudio.speak(c.sent);
        const st = container.querySelector('#u9-status');
        if (seen.size >= 4) {
          st.textContent = `🎉 "${c.sent}" (+1 Bintang!)`;
          onEarnStar();
        } else {
          st.textContent = `🔊 "${c.sent}" (${seen.size}/4)`;
        }
      });
    });
  }

  // UNIT 10: Picnic Feeder (Eat vs Drink)
  function renderPicnicFeeder(container, onEarnStar) {
    const foods = [
      { id: 'banana', label: 'Banana', icon: 'fruit_banana', verb: 'eats', who: 'Monkey' },
      { id: 'fish', label: 'Fish', icon: 'food_fish', verb: 'eats', who: 'Cat' },
      { id: 'milk', label: 'Milk', icon: 'food_milk', verb: 'drinks', who: 'Cat' },
      { id: 'chicken', label: 'Fried Chicken', icon: 'food_chicken', verb: 'eats', who: 'Hadi' },
      { id: 'rice', label: 'Rice', icon: 'food_rice', verb: 'eats', who: 'Siti' }
    ];
    const fed = new Set();

    container.innerHTML = `
      <div class="object-play-grid">
        ${foods.map(f => `
          <button class="play-obj-card" data-fid="${f.id}">
            ${CuteSVG.get(f.icon)}
            <span>${f.label}</span>
          </button>
        `).join('')}
      </div>
      <div class="game-status" id="u10-status">Ketuk semua makanan &amp; minuman untuk memberi makan teman &amp; hewan! (0/5)</div>
    `;
    container.querySelectorAll('.play-obj-card').forEach(card => {
      card.addEventListener('click', () => {
        const f = foods.find(x => x.id === card.dataset.fid);
        fed.add(f.id);
        const sent = `${f.who} ${f.verb} ${f.label}!`;
        card.classList.remove('bounce-pop'); void card.offsetWidth; card.classList.add('bounce-pop');
        BookAudio.playCorrect();
        BookAudio.speak(sent);
        const st = container.querySelector('#u10-status');
        if (fed.size >= 5) {
          st.textContent = `🎉 Semua kenyang & senang! "${sent}" (+1 Bintang!)`;
          onEarnStar();
        } else {
          st.textContent = `🔊 "${sent}" (${fed.size}/5)`;
        }
      });
    });
  }

  return { renderGame };
})();
