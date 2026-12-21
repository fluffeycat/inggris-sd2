/**
 * Complete 10-Unit Curriculum Data (Kurikulum Merdeka - Fase A - Kelas 2 SD)
 * Based on Semester 1 (Units 1-5) & Semester 2 (Units 6-10) Framework
 */
const CHAPTERS_DATA = [
  {
    id: 1,
    slug: 'do-you-like-apple',
    titleEn: 'Do You Like Apple?',
    titleId: 'Apakah Kamu Suka Apel?',
    badge: '🍎',
    color: '#ff6b6b',
    bgSoft: '#fff5f5',
    image: 'assets/images/bab1.jpg',
    goal: 'Anak dapat bertanya "Do you like...?" serta menjawab dengan "Yes, I do." / "No, I don\'t." dan kalimat "I like / I do not like...".',
    dialogue: [
      { speaker: 'Siti', avatar: 'kid_girl', en: 'Do you like apple?', id: 'Apakah kamu suka apel?' },
      { speaker: 'Budi', avatar: 'kid_boy', en: 'Yes, I do. I like apple! I do not like banana.', id: 'Ya, aku suka! Aku suka apel! Aku tidak suka pisang.' }
    ],
    vocab: [
      { en: 'Apple', read: 'e-pel', id: 'Apel', icon: 'fruit_apple' },
      { en: 'Banana', read: 'be-na-na', id: 'Pisang', icon: 'fruit_banana' },
      { en: 'Watermelon', read: 'wo-ter-me-lon', id: 'Semangka', icon: 'fruit_watermelon' },
      { en: 'Orange', read: 'o-renj', id: 'Jeruk', icon: 'fruit_orange' },
      { en: 'Mango', read: 'meng-go', id: 'Mangga', icon: 'fruit_mango' },
      { en: 'Strawberry', read: 'stro-be-ri', id: 'Stroberi', icon: 'fruit_strawberry' },
      { en: 'Do you like...?', read: 'du yu laik', id: 'Apakah kamu suka...?', icon: 'happy_yes' },
      { en: 'I do not like', read: 'ai du not laik', id: 'Aku tidak suka', icon: 'sad_no' }
    ],
    game: {
      type: 'fruit_liker',
      title: 'Kios Buah Kesukaan Mochi!',
      instruction: 'Ketuk setiap buah lucu untuk memilih Suka (❤️ I like) atau Tidak Suka (🙅 I don\'t like), lalu ketuk "Tanya Mochi!"'
    },
    quiz: [
      {
        q: 'Lihat gambar apel dan wajah senyum! Jawaban yang benar untuk "Do you like apple?" adalah...',
        promptIcon: 'fruit_apple',
        options: [
          { label: 'Yes, I do!', icon: 'happy_yes', correct: true },
          { label: "No, I don't.", icon: 'sad_no', correct: false },
          { label: 'Banana', icon: 'fruit_banana', correct: false }
        ]
      },
      {
        q: 'Manakah buah yang bernama "Watermelon"?',
        promptSpeak: 'Do you like watermelon?',
        options: [
          { label: 'Orange', icon: 'fruit_orange', correct: false },
          { label: 'Watermelon', icon: 'fruit_watermelon', correct: true },
          { label: 'Mango', icon: 'fruit_mango', correct: false }
        ]
      },
      {
        q: 'Jika kamu TIDAK suka stroberi, kalimat apa yang diucapkan?',
        promptIcon: 'fruit_strawberry',
        options: [
          { label: 'I like strawberry.', icon: 'happy_yes', correct: false },
          { label: "I don't like strawberry.", icon: 'sad_no', correct: true },
          { label: 'Yes, I do.', icon: 'fruit_grapes', correct: false }
        ]
      },
      {
        q: 'Dengarkan suara! Manakah gambar buah "Mango"?',
        promptSpeak: 'I like mango!',
        options: [
          { label: 'Apple', icon: 'fruit_apple', correct: false },
          { label: 'Pineapple', icon: 'fruit_pineapple', correct: false },
          { label: 'Mango', icon: 'fruit_mango', correct: true }
        ]
      }
    ]
  },

  {
    id: 2,
    slug: 'my-father-likes-watermelon',
    titleEn: 'My Father Likes Watermelon',
    titleId: 'Ayahku Suka Semangka',
    badge: '🍉',
    color: '#ff922b',
    bgSoft: '#fff4e6',
    image: 'assets/images/bab2.jpg',
    goal: 'Anak dapat menyebutkan buah kesukaan anggota keluarga ("My father likes...") dan bertanya jawab menggunakan "Does my mother/father like...?".',
    dialogue: [
      { speaker: 'Rina', avatar: 'kid_girl', en: 'My father likes watermelon. Does your mother like banana?', id: 'Ayahku suka semangka. Apakah ibumu suka pisang?' },
      { speaker: 'Adi', avatar: 'kid_boy', en: 'Yes, she does! My father does not like banana.', id: 'Ya, ibu suka! Ayahku tidak suka pisang.' }
    ],
    vocab: [
      { en: 'My father likes...', read: 'mai fa-der laiks', id: 'Ayahku suka...', icon: 'fam_father' },
      { en: 'My mother likes...', read: 'mai ma-der laiks', id: 'Ibuku suka...', icon: 'fam_mother' },
      { en: 'My grandfather likes...', read: 'mai gren-fa-der laiks', id: 'Kakekku suka...', icon: 'fam_grandpa' },
      { en: 'My grandmother likes...', read: 'mai gren-ma-der laiks', id: 'Nenekku suka...', icon: 'fam_grandma' },
      { en: 'Yes, she does.', read: 'yes syi das', id: 'Ya, dia (pr) suka.', icon: 'happy_yes' },
      { en: 'No, he does not.', read: 'nou hi das not', id: 'Tidak, dia (lk) tidak suka.', icon: 'sad_no' }
    ],
    game: {
      type: 'family_fruit_party',
      title: 'Pesta Buah Keluarga!',
      instruction: 'Pilih anggota keluarga, lalu pilih buah favoritnya untuk mendengar kalimat "My father/mother likes..."!'
    },
    quiz: [
      {
        q: 'Ayah (Father) sedang tersenyum dengan semangka! Kalimat yang tepat adalah...',
        promptIcon: 'fam_father',
        options: [
          { label: 'My father likes watermelon.', icon: 'fruit_watermelon', correct: true },
          { label: 'My mother likes apple.', icon: 'fruit_apple', correct: false },
          { label: 'My father like banana.', icon: 'fruit_banana', correct: false }
        ]
      },
      {
        q: 'Ibu (Mother = she) suka jeruk. Jika ditanya "Does my mother like orange?", jawabnya...',
        promptIcon: 'fam_mother',
        options: [
          { label: 'Yes, she does.', icon: 'happy_yes', correct: true },
          { label: 'No, he does not.', icon: 'sad_no', correct: false },
          { label: 'Yes, I do.', icon: 'fruit_orange', correct: false }
        ]
      },
      {
        q: 'Ayah (he) TIDAK suka pisang. Bagaimana kalimat yang benar?',
        promptIcon: 'fruit_banana',
        options: [
          { label: "My father doesn't like banana.", icon: 'sad_no', correct: true },
          { label: 'My father likes banana.', icon: 'happy_yes', correct: false },
          { label: 'Yes, she does.', icon: 'fam_mother', correct: false }
        ]
      },
      {
        q: 'Siapakah anggota keluarga yang berkacamata ini? "My ... likes grapes!"',
        promptIcon: 'fam_grandpa',
        options: [
          { label: 'Grandfather', icon: 'fam_grandpa', correct: true },
          { label: 'Sister', icon: 'kid_girl', correct: false },
          { label: 'Mother', icon: 'fam_mother', correct: false }
        ]
      }
    ]
  },

  {
    id: 3,
    slug: 'where-is-my-pen',
    titleEn: 'Where Is My Pen?',
    titleId: 'Benda di Kelas (1 vs Banyak)',
    badge: '✏️',
    color: '#339af0',
    bgSoft: '#e7f5ff',
    image: 'assets/images/bab3.jpg',
    goal: 'Anak dapat membedakan benda tunggal (singular: "There is a pencil.") dan jamak (plural: "There are two pens.").',
    dialogue: [
      { speaker: 'Budi', avatar: 'kid_boy', en: 'There is a pencil on my desk. Where is my pen?', id: 'Ada sebuah pensil di mejaku. Di mana pulpenku?' },
      { speaker: 'Siti', avatar: 'kid_girl', en: 'Look! There are two pens in your pencil case!', id: 'Lihat! Ada dua pulpen di dalam kotak pensilmu!' }
    ],
    vocab: [
      { en: 'There is a pencil', read: 'der iz e pen-sel', id: 'Ada 1 pensil', icon: 'thing_pencil' },
      { en: 'There are two pens', read: 'der ar tu pens', id: 'Ada 2 pulpen', icon: 'thing_pen' },
      { en: 'Book', read: 'buk', id: 'Buku', icon: 'thing_book' },
      { en: 'Bag', read: 'beg', id: 'Tas sekolah', icon: 'thing_bag' },
      { en: 'Eraser', read: 'i-rei-ser', id: 'Penghapus', icon: 'thing_eraser' },
      { en: 'Ruler', read: 'ru-ler', id: 'Penggaris', icon: 'thing_ruler' }
    ],
    game: {
      type: 'singular_plural_box',
      title: 'Kotak Satu vs Banyak!',
      instruction: 'Tambah atau kurangi benda di meja belajar, lalu dengarkan perubahan "There is a..." menjadi "There are..."!'
    },
    quiz: [
      {
        q: 'Hitung jumlah pensil! Kalimat mana yang tepat?',
        countItems: { icon: 'thing_pencil', count: 1 },
        options: [
          { label: 'There is a pencil.', icon: 'thing_pencil', correct: true },
          { label: 'There are two pencils.', icon: 'thing_pen', correct: false },
          { label: 'There is a bag.', icon: 'thing_bag', correct: false }
        ]
      },
      {
        q: 'Hitung pulpennya ada berapa! Kalimat yang benar adalah...',
        countItems: { icon: 'thing_pen', count: 2 },
        options: [
          { label: 'There is a pen.', icon: 'thing_pencil', correct: false },
          { label: 'There are two pens.', icon: 'thing_pen', correct: true },
          { label: 'There are three books.', icon: 'thing_book', correct: false }
        ]
      },
      {
        q: 'Hitung bukunya! Pilih kalimat yang cocok:',
        countItems: { icon: 'thing_book', count: 3 },
        options: [
          { label: 'There is a book.', icon: 'thing_eraser', correct: false },
          { label: 'There are three books.', icon: 'thing_book', correct: true },
          { label: 'There are two rulers.', icon: 'thing_ruler', correct: false }
        ]
      },
      {
        q: 'Dengarkan! Gambar mana yang merupakan "Eraser"?',
        promptSpeak: 'There is an eraser.',
        options: [
          { label: 'Bag', icon: 'thing_bag', correct: false },
          { label: 'Ruler', icon: 'thing_ruler', correct: false },
          { label: 'Eraser', icon: 'thing_eraser', correct: true }
        ]
      }
    ]
  },

  {
    id: 4,
    slug: 'how-many-books',
    titleEn: 'How Many Books Are There?',
    titleId: 'Berhitung Angka 11–20',
    badge: '📚',
    color: '#7950f2',
    bgSoft: '#f3f0ff',
    image: 'assets/images/bab4.jpg',
    goal: 'Anak dapat menyebutkan angka 11–20 dan menghitung benda jamak menggunakan kalimat "There are eleven bottles / sixteen boxes.".',
    dialogue: [
      { speaker: 'Rina', avatar: 'kid_girl', en: 'How many bottles are there on the shelf?', id: 'Ada berapa botol di rak itu?' },
      { speaker: 'Dito', avatar: 'kid_boy', en: 'Let us count! There are eleven bottles and sixteen boxes!', id: 'Ayo kita hitung! Ada sebelas botol dan enam belas kotak!' }
    ],
    vocab: [
      { en: 'Eleven', read: 'i-le-ven', id: '11 (Sebelas)', num: 11, bg: '#ff6b6b' },
      { en: 'Twelve', read: 'twelf', id: '12 (Dua belas)', num: 12, bg: '#ff922b' },
      { en: 'Thirteen', read: 'ter-tin', id: '13 (Tiga belas)', num: 13, bg: '#fab005' },
      { en: 'Fourteen', read: 'for-tin', id: '14 (Empat belas)', num: 14, bg: '#40c057' },
      { en: 'Fifteen', read: 'fif-tin', id: '15 (Lima belas)', num: 15, bg: '#20c997' },
      { en: 'Sixteen', read: 'siks-tin', id: '16 (Enam belas)', num: 16, bg: '#339af0' },
      { en: 'Eighteen', read: 'ei-tin', id: '18 (Delapan belas)', num: 18, bg: '#7950f2' },
      { en: 'Twenty', read: 'twen-ti', id: '20 (Dua puluh)', num: 20, bg: '#e64980' }
    ],
    game: {
      type: 'bookshelf_counter',
      title: 'Rak Buku Ajaib 11–20!',
      instruction: 'Ketuk tombol benda untuk menghitung dari 11 sampai 20 dan dengarkan suara angkanya!'
    },
    quiz: [
      {
        q: 'Hitung semua botol lucunya! Ada berapa ya?',
        countItems: { icon: 'thing_bottle', count: 11 },
        options: [
          { label: 'Eleven bottles', num: 11, bg: '#ff6b6b', correct: true },
          { label: 'Thirteen bottles', num: 13, bg: '#fab005', correct: false },
          { label: 'Sixteen bottles', num: 16, bg: '#339af0', correct: false }
        ]
      },
      {
        q: 'Hitung semua kotak oranye ini! Jawabannya adalah...',
        countItems: { icon: 'thing_box', count: 16 },
        options: [
          { label: 'Fourteen boxes', num: 14, bg: '#40c057', correct: false },
          { label: 'Sixteen boxes', num: 16, bg: '#339af0', correct: true },
          { label: 'Twenty boxes', num: 20, bg: '#e64980', correct: false }
        ]
      },
      {
        q: 'Dengarkan angkanya! Manakah angka "Twelve"?',
        promptSpeak: 'Twelve!',
        options: [
          { label: 'Twelve', num: 12, bg: '#ff922b', correct: true },
          { label: 'Fifteen', num: 15, bg: '#20c997', correct: false },
          { label: 'Eighteen', num: 18, bg: '#7950f2', correct: false }
        ]
      },
      {
        q: 'Hitung semua pensilnya! Ada berapa pensil?',
        countItems: { icon: 'thing_pencil', count: 14 },
        options: [
          { label: 'Eleven pencils', num: 11, bg: '#ff6b6b', correct: false },
          { label: 'Fourteen pencils', num: 14, bg: '#40c057', correct: true },
          { label: 'Twenty pencils', num: 20, bg: '#e64980', correct: false }
        ]
      }
    ]
  },

  {
    id: 5,
    slug: 'where-is-my-pencil',
    titleEn: 'Where Is My Pencil?',
    titleId: 'Preposisi: In, On, Under',
    badge: '🎒',
    color: '#e64980',
    bgSoft: '#fff0f6',
    image: 'assets/images/bab5.jpg',
    goal: 'Anak dapat menggunakan preposisi (on, under, in) bersama jumlah benda dan perlengkapan sekolah.',
    dialogue: [
      { speaker: 'Budi', avatar: 'kid_boy', en: 'Twelve pencils are on the table. There are two pens under the table.', id: 'Dua belas pensil ada di atas meja. Ada dua pulpen di bawah meja.' },
      { speaker: 'Siti', avatar: 'kid_girl', en: 'And look! There is a book in my bag!', id: 'Dan lihat! Ada sebuah buku di dalam tasku!' }
    ],
    vocab: [
      { en: 'On the table', read: 'on de tei-bel', id: 'Di atas meja', icon: 'prep_on' },
      { en: 'Under the table', read: 'an-der de tei-bel', id: 'Di bawah meja', icon: 'prep_under' },
      { en: 'In my bag', read: 'in mai beg', id: 'Di dalam tasku', icon: 'prep_in' },
      { en: 'Pencil', read: 'pen-sel', id: 'Pensil', icon: 'thing_pencil' },
      { en: 'Pen', read: 'pen', id: 'Pulpen', icon: 'thing_pen' },
      { en: 'Bag', read: 'beg', id: 'Tas', icon: 'thing_bag' }
    ],
    game: {
      type: 'preposition_room',
      title: 'Petak Umpet Benda di Kelas!',
      instruction: 'Ketuk tombol ON, UNDER, atau IN untuk memindahkan benda lucu dan mendengar kalimat lengkapnya!'
    },
    quiz: [
      {
        q: 'Lihat gambar pensil di ATAS meja! Kalimat yang tepat adalah...',
        promptIcon: 'prep_on',
        options: [
          { label: 'On the table', icon: 'prep_on', correct: true },
          { label: 'Under the table', icon: 'prep_under', correct: false },
          { label: 'In my bag', icon: 'prep_in', correct: false }
        ]
      },
      {
        q: 'Di mana dua pulpen itu? "There are two pens ... the table."',
        promptIcon: 'prep_under',
        options: [
          { label: 'in', icon: 'prep_in', correct: false },
          { label: 'under', icon: 'prep_under', correct: true },
          { label: 'on', icon: 'prep_on', correct: false }
        ]
      },
      {
        q: 'Lihat buku yang mengintip! "There is a book ... my bag."',
        promptIcon: 'prep_in',
        options: [
          { label: 'in', icon: 'prep_in', correct: true },
          { label: 'under', icon: 'prep_under', correct: false },
          { label: 'on', icon: 'prep_on', correct: false }
        ]
      },
      {
        q: 'Dengarkan kalimatnya! Gambar mana yang tepat?',
        promptSpeak: 'There are two pens under the table.',
        options: [
          { label: 'Pencil ON table', icon: 'prep_on', correct: false },
          { label: 'Pens UNDER table', icon: 'prep_under', correct: true },
          { label: 'Book IN bag', icon: 'prep_in', correct: false }
        ]
      }
    ]
  },

  {
    id: 6,
    slug: 'it-is-my-family',
    titleEn: 'It Is My Family',
    titleId: 'Keluarga & Teman (My/Your/His/Her)',
    badge: '👨‍👩‍👧‍👦',
    color: '#20c997',
    bgSoft: '#e6fcf5',
    image: 'assets/images/bab6.jpg',
    goal: 'Anak dapat menggunakan kata ganti kepemilikan my, your, his, dan her terkait teman dan keluarga.',
    dialogue: [
      { speaker: 'Rina', avatar: 'kid_girl', en: 'She is Lala. She is my friend. This is her bag.', id: 'Dia Lala. Dia temanku. Ini tas miliknya (pr).' },
      { speaker: 'Adi', avatar: 'kid_boy', en: 'He is Adi. He is my brother. This is his pen.', id: 'Dia Adi. Dia saudara laki-lakiku. Ini pulpen miliknya (lk).' }
    ],
    vocab: [
      { en: 'She is my friend', read: 'syi iz mai frend', id: 'Dia temanku (pr)', icon: 'kid_girl' },
      { en: 'He is my brother', read: 'hi iz mai bra-der', id: 'Dia saudaraku (lk)', icon: 'kid_boy' },
      { en: 'My father', read: 'mai fa-der', id: 'Ayahku', icon: 'fam_father' },
      { en: 'Your mother', read: 'yor ma-der', id: 'Ibumu', icon: 'fam_mother' },
      { en: 'His bag', read: 'his beg', id: 'Tas miliknya (lk)', icon: 'thing_bag' },
      { en: 'Her book', read: 'her buk', id: 'Buku miliknya (pr)', icon: 'thing_book' }
    ],
    game: {
      type: 'family_owner_card',
      title: 'Tebak Pemilik Benda!',
      instruction: 'Pilih tokoh (Lala, Adi, Father, Mother) lalu pilih bendanya untuk membuat kalimat "his/her/my"!'
    },
    quiz: [
      {
        q: 'Lala adalah anak perempuan. Kalimat yang tepat adalah...',
        promptIcon: 'kid_girl',
        options: [
          { label: 'She is Lala. She is my friend.', icon: 'kid_girl', correct: true },
          { label: 'He is Lala. He is my brother.', icon: 'kid_boy', correct: false },
          { label: 'It is a lion.', icon: 'anim_lion', correct: false }
        ]
      },
      {
        q: 'Adi adalah anak laki-laki. Tas ini milik Adi -> "This is ... bag."',
        promptIcon: 'kid_boy',
        options: [
          { label: 'her bag', icon: 'fam_mother', correct: false },
          { label: 'his bag', icon: 'thing_bag', correct: true },
          { label: 'she bag', icon: 'kid_girl', correct: false }
        ]
      },
      {
        q: 'Buku ini milik Ibu (She). Kalimat yang benar adalah...',
        promptIcon: 'fam_mother',
        options: [
          { label: 'This is his book.', icon: 'fam_father', correct: false },
          { label: 'This is her book.', icon: 'thing_book', correct: true },
          { label: 'He is my mother.', icon: 'kid_boy', correct: false }
        ]
      },
      {
        q: 'Dengarkan! Siapakah dia?',
        promptSpeak: 'He is Adi. He is my brother.',
        options: [
          { label: 'Adi (Brother)', icon: 'kid_boy', correct: true },
          { label: 'Lala (Friend)', icon: 'kid_girl', correct: false },
          { label: 'Grandmother', icon: 'fam_grandma', correct: false }
        ]
      }
    ]
  },

  {
    id: 7,
    slug: 'she-is-my-sister',
    titleEn: 'She Is My Sister',
    titleId: 'Tinggi, Pendek, Besar, Kecil',
    badge: '📏',
    color: '#0ca678',
    bgSoft: '#e6fcf5',
    image: 'assets/images/bab7.jpg',
    goal: 'Anak dapat menggunakan kata sifat big, small, short, dan tall untuk mendeskripsikan teman dan keluarga.',
    dialogue: [
      { speaker: 'Isman', avatar: 'kid_boy', en: 'He is Hikam. He is tall! I am Isman. My father is tall.', id: 'Dia Hikam. Dia tinggi! Aku Isman. Ayahku tinggi.' },
      { speaker: 'Asih', avatar: 'kid_girl', en: 'You are Asih. Your mother is big, and my little cat is small!', id: 'Kamu Asih. Ibumu besar, dan kucing kecilku mungil!' }
    ],
    vocab: [
      { en: 'Tall', read: 'tol', id: 'Tinggi', icon: 'adj_tall' },
      { en: 'Short', read: 'syort', id: 'Pendek', icon: 'adj_short' },
      { en: 'Big', read: 'big', id: 'Besar', icon: 'adj_big' },
      { en: 'Small', read: 'smol', id: 'Kecil', icon: 'adj_small' },
      { en: 'My father is tall', read: 'mai fa-der iz tol', id: 'Ayahku tinggi', icon: 'fam_father' },
      { en: 'Your mother is big', read: 'yor ma-der iz big', id: 'Ibumu besar', icon: 'fam_mother' }
    ],
    game: {
      type: 'size_height_lab',
      title: 'Mesin Ajaib Tinggi & Besar!',
      instruction: 'Ketuk tombol Tall, Short, Big, atau Small untuk melihat perubahan ukuran karakter secara langsung!'
    },
    quiz: [
      {
        q: 'Lihat gambarnya! Lawan kata dari TALL (tinggi) adalah...',
        promptIcon: 'adj_tall',
        options: [
          { label: 'Short (Pendek)', icon: 'adj_short', correct: true },
          { label: 'Big (Besar)', icon: 'adj_big', correct: false },
          { label: 'Tall (Tinggi)', icon: 'adj_tall', correct: false }
        ]
      },
      {
        q: 'Gambar ini sangat mungil! Kata sifatnya adalah...',
        promptIcon: 'adj_small',
        options: [
          { label: 'Big', icon: 'adj_big', correct: false },
          { label: 'Small', icon: 'adj_small', correct: true },
          { label: 'Tall', icon: 'adj_tall', correct: false }
        ]
      },
      {
        q: 'Dengarkan kalimatnya! Gambar mana yang cocok?',
        promptSpeak: 'He is Hikam. He is tall.',
        options: [
          { label: 'Tall', icon: 'adj_tall', correct: true },
          { label: 'Short', icon: 'adj_short', correct: false },
          { label: 'Small', icon: 'adj_small', correct: false }
        ]
      },
      {
        q: 'Lawan kata dari SMALL (kecil) adalah...',
        promptIcon: 'adj_big',
        options: [
          { label: 'Short', icon: 'adj_short', correct: false },
          { label: 'Big', icon: 'adj_big', correct: true },
          { label: 'Small', icon: 'adj_small', correct: false }
        ]
      }
    ]
  },

  {
    id: 8,
    slug: 'the-elephant-is-big',
    titleEn: 'The Elephant Is Big',
    titleId: 'Hewan Lucu & Ciri-Cirinya',
    badge: '🐘',
    color: '#5c7cfa',
    bgSoft: '#edf2ff',
    image: 'assets/images/bab8.jpg',
    goal: 'Anak dapat mengenali nama-nama hewan serta mendeskripsikan ciri khasnya (big, small, strong, fat, tall).',
    dialogue: [
      { speaker: 'Budi', avatar: 'kid_boy', en: 'There is a lion in the picture. It is strong!', id: 'Ada seekor singa di gambar. Singa itu kuat!' },
      { speaker: 'Siti', avatar: 'kid_girl', en: 'Look! There are three cows in the cage. They are fat!', id: 'Lihat! Ada tiga sapi di kandang. Mereka gemuk!' }
    ],
    vocab: [
      { en: 'Elephant (big)', read: 'e-le-fen', id: 'Gajah (besar)', icon: 'anim_elephant' },
      { en: 'Lion (strong)', read: 'lai-en', id: 'Singa (kuat)', icon: 'anim_lion' },
      { en: 'Cow (fat)', read: 'kau', id: 'Sapi (gemuk)', icon: 'anim_cow' },
      { en: 'Giraffe (tall)', read: 'ji-raf', id: 'Jerapah (tinggi)', icon: 'anim_giraffe' },
      { en: 'Monkey', read: 'mang-ki', id: 'Monyet', icon: 'anim_monkey' },
      { en: 'Mouse (small)', read: 'maus', id: 'Tikus (kecil)', icon: 'anim_mouse' }
    ],
    game: {
      type: 'zoo_safari',
      title: 'Taman Safari Hewan Lucu!',
      instruction: 'Ketuk semua hewan di kebun binatang untuk mendengar suara dan kalimat deskripsinya!'
    },
    quiz: [
      {
        q: 'Hewan ini sangat kuat! "There is a lion. It is..."',
        promptIcon: 'anim_lion',
        options: [
          { label: 'strong', icon: 'anim_lion', correct: true },
          { label: 'small', icon: 'anim_mouse', correct: false },
          { label: 'thin', icon: 'adj_short', correct: false }
        ]
      },
      {
        q: 'Hitung sapinya! "There are three cows in the cage. They are..."',
        countItems: { icon: 'anim_cow', count: 3 },
        options: [
          { label: 'fat', icon: 'anim_cow', correct: true },
          { label: 'short', icon: 'adj_short', correct: false },
          { label: 'small', icon: 'anim_mouse', correct: false }
        ]
      },
      {
        q: 'Dengarkan! Hewan manakah yang "big"?',
        promptSpeak: 'The elephant is big.',
        options: [
          { label: 'Mouse', icon: 'anim_mouse', correct: false },
          { label: 'Elephant', icon: 'anim_elephant', correct: true },
          { label: 'Cat', icon: 'anim_cat', correct: false }
        ]
      },
      {
        q: 'Hewan mana yang sangat kecil ("It is small")?',
        promptIcon: 'anim_mouse',
        options: [
          { label: 'Mouse', icon: 'anim_mouse', correct: true },
          { label: 'Elephant', icon: 'anim_elephant', correct: false },
          { label: 'Giraffe', icon: 'anim_giraffe', correct: false }
        ]
      }
    ]
  },

  {
    id: 9,
    slug: 'the-giraffe-is-tall',
    titleEn: 'The Giraffe Is Tall',
    titleId: 'Bagian Tubuh Hewan',
    badge: '🦒',
    color: '#d97706',
    bgSoft: '#fff9db',
    image: 'assets/images/bab9.jpg',
    goal: 'Anak dapat menyebutkan bagian tubuh hewan (ears, nose, legs, neck, tail) dengan kalimat "It has...".',
    dialogue: [
      { speaker: 'Rina', avatar: 'kid_girl', en: 'It is a lion. It is big. It has four legs!', id: 'Ini singa. Singa itu besar. Ia punya empat kaki!' },
      { speaker: 'Dito', avatar: 'kid_boy', en: 'It is an elephant. It has big ears and a long nose!', id: 'Ini gajah. Ia punya telinga besar dan hidung panjang!' }
    ],
    vocab: [
      { en: 'Big ears', read: 'big irs', id: 'Telinga besar', icon: 'part_ears' },
      { en: 'Four legs', read: 'for legs', id: 'Empat kaki', icon: 'part_legs' },
      { en: 'Long nose', read: 'long nous', id: 'Hidung panjang', icon: 'anim_elephant' },
      { en: 'Long neck', read: 'long nek', id: 'Leher panjang', icon: 'anim_giraffe' },
      { en: 'Lion', read: 'lai-en', id: 'Singa', icon: 'anim_lion' },
      { en: 'Monkey', read: 'mang-ki', id: 'Monyet', icon: 'anim_monkey' }
    ],
    game: {
      type: 'animal_body_inspector',
      title: 'Detektif Bagian Tubuh Hewan!',
      instruction: 'Pilih hewan (Gajah, Jerapah, atau Singa) lalu ketuk kartu bagian tubuhnya untuk mendengar kalimat "It has..."!'
    },
    quiz: [
      {
        q: '"It has big ears and a long nose." Hewan apakah aku?',
        promptIcon: 'part_ears',
        options: [
          { label: 'Elephant', icon: 'anim_elephant', correct: true },
          { label: 'Mouse', icon: 'anim_mouse', correct: false },
          { label: 'Fish', icon: 'food_fish', correct: false }
        ]
      },
      {
        q: '"It is tall. It has a long neck." Hewan apakah ini?',
        promptSpeak: 'It is tall. It has a long neck.',
        options: [
          { label: 'Cow', icon: 'anim_cow', correct: false },
          { label: 'Giraffe', icon: 'anim_giraffe', correct: true },
          { label: 'Cat', icon: 'anim_cat', correct: false }
        ]
      },
      {
        q: '"It is a lion. It is big. It has four ..."',
        promptIcon: 'anim_lion',
        options: [
          { label: 'legs', icon: 'part_legs', correct: true },
          { label: 'apples', icon: 'fruit_apple', correct: false },
          { label: 'books', icon: 'thing_book', correct: false }
        ]
      },
      {
        q: 'Gajah punya hidung/belalai yang panjang -> "It has a ... nose."',
        promptIcon: 'anim_elephant',
        options: [
          { label: 'short', icon: 'adj_short', correct: false },
          { label: 'long', icon: 'anim_elephant', correct: true },
          { label: 'small', icon: 'adj_small', correct: false }
        ]
      }
    ]
  },

  {
    id: 10,
    slug: 'yummy-fried-chicken',
    titleEn: 'Yummy Fried Chicken',
    titleId: 'Makanan & Minuman Lezat',
    badge: '🍗',
    color: '#e03131',
    bgSoft: '#fff5f5',
    image: 'assets/images/bab10.jpg',
    goal: 'Anak dapat menyebutkan makanan & minuman (fried chicken, rice, fish, milk, banana), kata kerja eat/drink, serta tanya jawab "Do you like rice?".',
    dialogue: [
      { speaker: 'Hadi', avatar: 'kid_boy', en: 'I eat fried chicken! Do you like rice? Yes, I do!', id: 'Aku makan ayam goreng! Apakah kamu suka nasi? Ya, aku suka!' },
      { speaker: 'Siti', avatar: 'kid_girl', en: 'She drinks milk. Monkey eats banana, and cat eats fish!', id: 'Dia minum susu. Monyet makan pisang, dan kucing makan ikan!' }
    ],
    vocab: [
      { en: 'Fried chicken', read: 'fraid chi-ken', id: 'Ayam goreng', icon: 'food_chicken' },
      { en: 'Rice', read: 'rais', id: 'Nasi', icon: 'food_rice' },
      { en: 'Milk', read: 'milk', id: 'Susu', icon: 'food_milk' },
      { en: 'Fish', read: 'fisy', id: 'Ikan', icon: 'food_fish' },
      { en: 'Bread', read: 'bred', id: 'Roti', icon: 'food_bread' },
      { en: 'Banana', read: 'be-na-na', id: 'Pisang', icon: 'fruit_banana' }
    ],
    game: {
      type: 'picnic_feeder',
      title: 'Beri Makan Teman & Hewan Lapar!',
      instruction: 'Pilih makanan atau minuman, lalu ketuk karakter yang cocok (Monkey, Cat, Hadi, atau Siti)!'
    },
    quiz: [
      {
        q: 'Gambar ini adalah makanan favorit Hadi! "I eat ..."',
        promptIcon: 'food_chicken',
        options: [
          { label: 'fried chicken', icon: 'food_chicken', correct: true },
          { label: 'milk', icon: 'food_milk', correct: false },
          { label: 'pencil', icon: 'thing_pencil', correct: false }
        ]
      },
      {
        q: 'Untuk segelas susu, kata kerja yang tepat adalah "She ... milk."',
        promptIcon: 'food_milk',
        options: [
          { label: 'eats', icon: 'food_rice', correct: false },
          { label: 'drinks', icon: 'food_milk', correct: true },
          { label: 'has legs', icon: 'part_legs', correct: false }
        ]
      },
      {
        q: 'Dengarkan! Apa yang dimakan monyet?',
        promptSpeak: 'Monkey eats banana!',
        options: [
          { label: 'Fish', icon: 'food_fish', correct: false },
          { label: 'Banana', icon: 'fruit_banana', correct: true },
          { label: 'Rice', icon: 'food_rice', correct: false }
        ]
      },
      {
        q: 'Kucing makan ikan dan minum susu -> "Cat eats ... and drinks milk."',
        promptIcon: 'anim_cat',
        options: [
          { label: 'fish', icon: 'food_fish', correct: true },
          { label: 'bread', icon: 'food_bread', correct: false },
          { label: 'watermelon', icon: 'fruit_watermelon', correct: false }
        ]
      }
    ]
  }
];
