// Data hewan ternak

export const animals = [
  {
    slug: 'sapi',
    name: 'Sapi',
    description: 'Informasi kesehatan dan perawatan sapi.',
    cardImage: '/img/sapi-card.jpg',
    heroImage: '/img/sapi-hero.jpg',
    summary: {
      karakteristik:
        'Sapi merupakan hewan ternak besar dengan tubuh kuat dan berkaki empat. Sapi banyak dipelihara untuk menghasilkan daging dan susu.',
      perawatan:
        'Sediakan kandang yang bersih dan memiliki sirkulasi udara yang baik. Berikan air bersih, jaga kebersihan tubuh dan kandang, serta lakukan pemeriksaan kesehatan secara rutin.',
      pakan:
        'Pakan utama sapi berupa rumput dan hijauan. Pakan dapat dilengkapi dengan jerami, silase, atau konsentrat untuk memenuhi kebutuhan nutrisi.'
    },
    sections: [
      {
        title: 'Karakteristik',
        paragraphs: [
          'Sapi tergolong sebagai hewan ternak besar yang memiliki anatomi tubuh yang kuat dan berjalan dengan empat kaki. Sapi dipelihara secara intensif untuk diambil daging (sapi potong) dan susu (sapi perah). Selain itu, beberapa industri memanfaatkan hasil sampingnya seperti kulit, tanduk, hingga kotorannya untuk pupuk organik.'
        ]
      },
      {
        title: 'Pakan',
        paragraphs: [
          'Sebagai hewan herbivora dan ruminansia (memamah biak), makanan sapi harus diatur agar pencernaannya yang berlambung empat tetap sehat:'
        ],
        bullets: [
          {
            label: 'Rumput dan Hijauan:',
            text: 'Merupakan makanan pokok (sumber serat utama) yang sangat penting untuk mendukung kerja bakteri baik di dalam lambung sapi.'
          },
          {
            label: 'Pakan Tambahan/Pelengkap:',
            text: 'Meliputi jerami (sumber serat kering), silase (hijauan yang diawetkan melalui proses fermentasi), serta konsentrat (pakan buatan kaya protein dan karbohidrat) untuk mempercepat penggemukan dan meningkatkan produksi susu.'
          }
        ]
      },
      {
        title: 'Perawatan Dasar',
        paragraphs: [
          'Kunci utama keberhasilan peternakan sapi terletak pada manajemen pemeliharaan yang higienis:'
        ],
        bullets: [
          {
            label: 'Kandang:',
            text: 'Harus selalu bersih, kering, tidak licin, dan memiliki sirkulasi udara (ventilasi) yang baik agar sapi terhindar dari stres pernapasan.'
          },
          {
            label: 'Sanitasi Sapi:',
            text: 'Pembersihan tubuh sapi dan area kandang secara rutin guna menekan perkembangbiakan kuman.'
          },
          {
            label: 'Air Bersih:',
            text: 'Sapi membutuhkan pasokan air minum yang melimpah dan steril setiap harinya.'
          },
          {
            label: 'Kesehatan Berkala:',
            text: 'Melakukan cek medis rutin oleh dokter hewan untuk pemberian vitamin, vaksinasi, dan pencegahan dini terhadap wabah.'
          }
        ]
      },
      {
        title: 'Penyakit Umum',
        bullets: [
          {
            label: 'PMK (Penyakit Mulut dan Kuku):',
            text: 'Penyakit yang sangat menular akibat infeksi virus. Menyebabkan demam tinggi, air liur berlebih (hipersalivasi), serta luka lepuh di mulut dan sela-sela kuku yang bisa membuat kuku sapi terlepas.'
          },
          {
            label: 'LSD (Lumpy Skin Disease):',
            text: 'Penyakit kulit menular akibat virus Poxviridae yang disebabkan melalui gigitan vektor seperti nyamuk atau lalat. Tandanya adalah munculnya benjolan-benjolan keras (nodul) pada kulit di seluruh tubuh sapi yang bisa pecah menjadi luka terbuka.'
          },
          {
            label: 'Cacingan:',
            text: 'Gangguan parasit internal yang menyerang hati atau usus sapi. Mengakibatkan zat nutrisi makanan diserap cacing, sehingga sapi menjadi kurus, lesu, dan bulunya kusam meski makan banyak.'
          },
          {
            label: 'Kembung (Bloat/Timpani):',
            text: 'Kondisi darurat pencernaan akibat akumulasi gas berlebih di dalam rumen (perut besar) sapi. Biasanya terjadi karena sapi terlalu banyak mengonsumsi hijauan muda atau leguminosa basah yang mudah membentuk busa di dalam lambung, sehingga gas tidak bisa dikeluarkan.'
          }
        ]
      }
    ],
    diseases: [
      { label: 'PMK', slug: 'pmk' },
      { label: 'LSD', slug: 'lsd' },
      { label: 'Cacingan', slug: null },
      { label: 'Kembung (bloat)', slug: null }
    ]
  },
  {
    slug: 'kambing',
    name: 'Kambing',
    description: 'Informasi kesehatan dan perawatan kambing.',
    cardImage: '/img/kambing-card.jpg',
    heroImage: '/img/kambing-hero.jpg',
    summary: {
      karakteristik:
        'Kambing merupakan hewan ternak berukuran sedang yang mudah beradaptasi dan banyak dipelihara untuk menghasilkan daging dan susu.',
      perawatan:
        'Pastikan kandang tetap kering, bersih, dan memiliki sirkulasi udara yang baik. Periksa kondisi tubuh, kuku, dan bulu secara rutin.',
      pakan:
        'Pakan kambing dapat berupa rumput, daun-daunan, hijauan, jerami, dan konsentrat. Pastikan tersedia air minum yang bersih setiap hari.'
    },
    sections: [
      {
        title: 'Karakteristik',
        paragraphs: [
          'Kambing (Capra aegagrus hircus) merupakan salah satu hewan ternak paling populer di dunia karena efisiensinya. Rata-rata bobot kambing dewasa 20–100 kg. Dibanding dengan hewan ternak besar seperti sapi, ukuran tubuhnya sedang ini membuat kambing jauh lebih hemat lahan, lebih mudah ditangani oleh peternak mandiri, serta memiliki risiko cedera fisik yang minim saat proses pemeliharaan. Selain keunggulan fisiknya, kambing dikenal memiliki daya adaptasi yang sangat luar biasa karena mampu bertahan hidup dan menyesuaikan diri dengan cepat di berbagai kondisi iklim, mulai dari wilayah tropis yang panas dan lembab hingga daerah semi-gersang maupun pegunungan berbatu. Di dalam dunia peternakan, hewan ini umumnya dipelihara secara luas untuk diambil dua komoditas utamanya, yaitu daging (seperti pada jenis kambing potong Boer atau Kacang) serta susu berkualitas tinggi (seperti pada jenis kambing perah Etawa atau Saanen) yang kaya akan nutrisi dan mudah dicerna oleh tubuh manusia.'
        ]
      },
      {
        title: 'Pakan',
        paragraphs: [
          'Secara alami, kambing adalah hewan browser (pemakan semak dan dedaunan tinggi), bukan sekedar grazer (pemakan rumput lapangan seperti sapi). Oleh karena itu, jenis pakannya sangat bervariasi:'
        ],
        bullets: [
          {
            label: 'Rumput dan Hijauan:',
            text: 'Menyediakan serat kasar yang sangat dibutuhkan oleh mikroba di dalam lambung kambing untuk memproduksi energi.'
          },
          {
            label: 'Daun-daunan (Rambanan):',
            text: 'Kambing sangat menyukai daun nangka, daun gamal (turi), lamtoro, dan kaliandra. Daun-daunan legum ini umumnya mengandung protein kasar yang lebih tinggi dibanding rumput biasa, sehingga sangat baik untuk pertumbuhan dan produksi susu.'
          },
          {
            label: 'Jerami & Konsentrat:',
            text: 'Jerami digunakan sebagai pakan serat alternatif (biasanya difermentasi dulu agar lebih empuk). Sementara konsentrat (seperti dedak padi, bungkil kelapa, atau polar) diberikan sebagai pakan penguat yang kaya karbohidrat dan protein untuk mempercepat penggemukan.'
          },
          {
            label: 'Kebutuhan Air Bersih:',
            text: 'Air sangat vital bagi kambing, terutama kambing perah yang sedang memproduksi susu. Air harus diganti setiap hari karena kambing sangat sensitif dan menolak minum dari wadah yang kotor atau berbau.'
          }
        ]
      },
      {
        title: 'Perawatan Dasar',
        paragraphs: [
          'Kambing rentan terhadap kelembapan, sehingga manajemen lingkungan hidupnya harus sangat diperhatikan:'
        ],
        bullets: [
          {
            label: 'Kandang Kering & Bersih:',
            text: 'Sistem kandang terbaik untuk kambing adalah kandang panggung. Desain ini membuat kotoran (srintil) dan urine langsung jatuh ke bawah, sehingga lantai tempat kambing berpijak selalu kering. Lantai yang becek atau lembab akan menjadi sarang jamur, bakteri dan memicu penyakit paru-paru (pneumonia).'
          },
          {
            label: 'Sirkulasi Udara (Ventilasi):',
            text: 'Udara di dalam kandang harus terus berputar agar gas amonia yang berasal dari urine kambing tidak mengendap. Gas amonia yang pekat dapat merusak saluran pernapasan dan membuat mata kambing mengalami iritasi atau kebutaan (pink eye).'
          },
          {
            label: 'Pemeriksaan Tubuh Secara Rutin:',
            text: 'Kuku kambing terus tumbuh, jika tidak dipotong secara berkala (minimal 2–3 bulan sekali), kuku akan menekuk, menyimpan kotoran/lumpur, dan memicu infeksi bakteri yang menyebabkan busuk kuku (foot rot). Bulu & kulit harus sering disikat atau dimandikan secara berkala untuk memastikan tidak ada kutu atau tungau yang bersembunyi di sela-sela bulunya.'
          }
        ]
      },
      {
        title: 'Penyakit Umum',
        bullets: [
          {
            label: 'Scabies (Kudis):',
            text: 'Disebabkan oleh tungau yang menggali terowongan di bawah kulit kambing untuk bertelur. Hal ini memicu gatal yang luar biasa sehingga kambing terus menggosokkan badannya ke tiang kandang hingga terluka. Jika dibiarkan, kerak tebal akan menutupi mata dan mulut, membuat kambing enggan makan dan akhirnya mati karena kelaparan.'
          },
          {
            label: 'Orf (Dakarangan):',
            text: 'Infeksi virus ini menyebabkan luka melepuh yang kemudian mengeras menjadi keropeng hitam di sekitar bibir. Karena area mulut terasa sangat perih, kambing (terutama Cempe/anak kambing) akan menolak menyusu atau makan. Penyakit ini menular dengan sangat cepat antar-kambing dan dapat menular ke tangan manusia jika ada luka terbuka.'
          },
          {
            label: 'Cacingan:',
            text: 'Kambing sering tertular telur cacing saat memakan rumput yang terlalu pendek atau rumput yang masih berembun di pagi hari (tempat larva cacing naik ke ujung daun). Cacing yang hidup di lambung atau hati akan menyedot darah dan nutrisi, menyebabkan kambing menderita anemia (gusi dan kelopak mata dalam terlihat pucat) dan kurus kering.'
          },
          {
            label: 'Kembung (Bloat):',
            text: 'Terjadi karena kegagalan kambing untuk mengeluarkan gas hasil fermentasi di dalam perutnya. Biasanya dipicu oleh pemberian daun muda yang basah dalam jumlah banyak secara mendadak. Perut sebelah kiri kambing akan membesar dan keras seperti gendang saat dipukul. Jika gas mendesak dada, kambing akan kesulitan bernapas dan bisa mati mendadak dalam hitungan jam.'
          }
        ]
      }
    ],
    diseases: [
      { label: 'Scabies', slug: 'scabies' },
      { label: 'Orf', slug: 'orf' },
      { label: 'Cacingan', slug: null },
      { label: 'Kembung', slug: null }
    ]
  },
  {
    slug: 'ayam',
    name: 'Ayam',
    description: 'Informasi kesehatan dan perawatan ayam.',
    cardImage: '/img/ayam-card.jpg',
    heroImage: '/img/ayam-hero.jpg',
    summary: {
      karakteristik:
        'Ayam merupakan unggas yang banyak dipelihara untuk menghasilkan daging dan telur. Ayam membutuhkan lingkungan yang bersih dan nyaman untuk tumbuh dengan baik.',
      perawatan:
        'Jaga kandang tetap bersih, kering, dan memiliki ventilasi yang baik. Sediakan air minum bersih serta lakukan pemantauan kondisi ayam secara rutin.',
      pakan:
        'Pakan ayam dapat berupa voer atau pakan komersial yang disesuaikan dengan usia dan tujuan pemeliharaan. Berikan pakan dan air secara cukup dan teratur.'
    },
    sections: [
      {
        title: 'Karakteristik',
        paragraphs: [
          'Ayam merupakan salah satu jenis hewan unggas yang paling populer dan banyak dipelihara secara luas oleh masyarakat untuk menghasilkan komoditas utama berupa daging dan telur. Sebagai makhluk hidup yang sensitif terhadap perubahan lingkungan, ayam membutuhkan kondisi habitat atau kandang yang selalu bersih, kering, dan nyaman agar mereka dapat tumbuh, berkembang, serta berproduksi dengan optimal. Pemeliharaan komoditas ini biasanya terbagi menjadi dua fokus utama, yakni ayam pedaging (broiler) yang mengejar pertumbuhan bobot tubuh secara cepat, serta ayam petelur (layer) yang dirawat secara khusus demi produktivitas dan kualitas telur yang dihasilkan setiap hari.'
        ]
      },
      {
        title: 'Pakan',
        paragraphs: [
          'Manajemen nutrisi yang tepat sangat memengaruhi efisiensi pertumbuhan dan kesehatan ayam:'
        ],
        bullets: [
          {
            label: 'Jenis Pakan:',
            text: 'Pakan ayam dapat berupa voer (pur) atau pakan komersial buatan pabrik yang komposisi nutrisinya (protein, karbohidrat, vitamin) sudah diukur secara akurat.'
          },
          {
            label: 'Penyesuaian Pakan:',
            text: 'Pemberian jenis voer harus disesuaikan dengan usia ayam (fase starter, grower, atau finisher) serta tujuan pemeliharaan (apakah untuk pembentukan daging atau perangsang produksi telur).'
          },
          {
            label: 'Pola Pemberian:',
            text: 'Pakan dan air minum harus diberikan secara cukup dan teratur setiap hari agar ayam tidak mengalami stres akibat kelaparan atau dehidrasi yang bisa menurunkan imun tubuh.'
          }
        ]
      },
      {
        title: 'Perawatan Dasar',
        paragraphs: [
          'Pemeliharaan lingkungan yang higienis menjadi kunci utama dalam mencegah tingkat kematian (mortalitas) yang tinggi pada ayam:'
        ],
        bullets: [
          {
            label: 'Kondisi Kandang:',
            text: 'Kandang wajib dijaga agar tetap bersih, kering, dan tidak lembap. Kelembapan yang tinggi pada alas kandang (litter) dapat memicu terbentuknya gas amonia dari kotoran ayam yang merusak pernapasan.'
          },
          {
            label: 'Ventilasi Kandang:',
            text: 'Harus memiliki sirkulasi udara yang baik agar pasokan oksigen bagi ayam selalu terpenuhi dan suhu di dalam kandang tidak terlalu panas.'
          },
          {
            label: 'Air Minum Bersih:',
            text: 'Menyediakan wadah air minum yang steril dan diganti secara berkala demi menghindari kontaminasi bakteri.'
          },
          {
            label: 'Pemantauan Rutin:',
            text: 'Melakukan pemantauan kondisi fisik dan perilaku ayam secara rutin guna mendeteksi secara dini jika ada ayam yang tampak lesu, sakit, atau tidak nafsu makan agar bisa segera dipisahkan (karantina).'
          }
        ]
      },
      {
        title: 'Penyakit Umum',
        bullets: [
          {
            label: 'Coccidiosis (Berak Darah):',
            text: 'Penyakit pencernaan yang disebabkan oleh parasit protozoa jenis Eimeria. Parasit ini merusak dinding usus ayam, sehingga menyebabkan diare parah yang sering kali disertai bercak darah, tubuh ayam kurus, bulu kusam, dan pertumbuhan terhambat.'
          },
          {
            label: 'Flu Burung (Avian Influenza):',
            text: 'Penyakit pernapasan yang sangat menular akibat infeksi virus Influenza tipe A. Penyakit ini sangat berbahaya karena bersifat akut, menyebabkan tingkat kematian yang sangat tinggi dalam waktu singkat, dan berstatus zoonosis (dapat menular ke manusia). Gejalanya meliputi jengger berwarna kebiruan, pembengkakan di kepala, dan gangguan pernapasan berat.'
          },
          {
            label: 'Newcastle Disease (ND/Tetelo):',
            text: 'Penyakit akibat infeksi Paramyxovirus yang menyerang sistem pernapasan, pencernaan, dan saraf ayam. Gejala khas dari tetelo adalah adanya gangguan saraf yang membuat leher ayam terputar atau melintir ke bawah (tortikolis), disertai batuk, bersin, tinja berwarna hijau, dan tingkat kematian yang sangat tinggi pada ayam yang belum divaksinasi.'
          }
        ]
      }
    ],
    diseases: [
      { label: 'Coccidiosis', slug: 'coccidiosis' },
      { label: 'Flu burung', slug: null },
      { label: 'Newcastle Disease (ND)', slug: null }
    ]
  }
]

export const getAnimal = (slug) => animals.find((animal) => animal.slug === slug)
