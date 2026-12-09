// Data penyakit ternak

export const diseases = [
  {
    slug: 'pmk',
    name: 'PMK',
    latin: 'Penyakit Mulut dan Kuku',
    animal: 'Sapi',
    animalSlug: 'sapi',
    cardImage: '/img/pmk-card.jpg',
    heroImage: '/img/pmk-hero.jpg',
    cardDescription:
      'PMK adalah penyakit menular akibat virus yang menyerang hewan berkuku belah. Penyakit ini menyebar cepat melalui kontak...',
    about:
      'Penyakit Mulut dan Kuku (PMK) adalah penyakit menular yang disebabkan oleh virus dan terutama menyerang hewan berkuku belah, seperti sapi, kambing, dan domba. Penyakit ini dapat menyebar dengan cepat melalui kontak langsung dengan hewan yang terinfeksi, lingkungan yang tercemar, maupun peralatan dan manusia yang membawa virus.',
    sections: [
      {
        key: 'gejala',
        title: 'Gejala',
        bullets: [
          'Demam dan hewan terlihat lemas.',
          'Nafsu makan menurun.',
          'Muncul lepuh atau luka pada mulut, lidah, gusi, dan sekitar kuku.',
          'Air liur keluar berlebihan.',
          'Hewan mengalami kesulitan berjalan atau pincang.',
          'Produksi susu dapat menurun pada sapi perah.'
        ]
      },
      {
        key: 'penyebab',
        title: 'Penyebab',
        intro:
          'PMK disebabkan oleh virus Foot-and-Mouth Disease (FMD). Penularannya dapat terjadi melalui:',
        bullets: [
          'Kontak langsung dengan hewan yang terinfeksi.',
          'Air liur, lendir, susu, atau kotoran hewan yang sakit.',
          'Peralatan, kendaraan, pakaian, atau alas kaki yang terkontaminasi.',
          'Perpindahan hewan dari daerah yang terinfeksi.'
        ]
      },
      {
        key: 'pencegahan',
        title: 'Pencegahan',
        bullets: [
          'Melakukan vaksinasi PMK sesuai program yang berlaku.',
          'Menjaga kebersihan kandang dan peralatan.',
          'Membatasi keluar-masuk hewan dari peternakan.',
          'Melakukan pemeriksaan terhadap hewan baru sebelum dicampurkan.',
          'Segera melaporkan hewan yang menunjukkan gejala mencurigakan.'
        ]
      },
      {
        key: 'perawatan',
        title: 'Perawatan',
        intro:
          'PMK tidak memiliki obat khusus untuk membunuh virusnya, sehingga perawatan berfokus pada membantu kondisi hewan dan mencegah penyebaran penyakit.',
        bullets: [
          'Pisahkan hewan yang sakit dari hewan sehat.',
          'Sediakan air minum yang cukup dan bersih.',
          'Berikan pakan yang mudah dimakan, terutama jika terdapat luka pada mulut.',
          'Jaga kandang tetap bersih, kering, dan nyaman.',
          'Bersihkan dan rawat luka pada mulut atau kaki sesuai arahan dokter hewan.',
          'Batasi perpindahan hewan, orang, dan peralatan dari kandang yang terinfeksi.',
          'Hubungi dokter hewan atau petugas kesehatan hewan untuk pemeriksaan dan penanganan lebih lanjut.'
        ]
      }
    ]
  },
  {
    slug: 'lsd',
    name: 'LSD',
    latin: 'Lumpy Skin Disease',
    animal: 'Sapi',
    animalSlug: 'sapi',
    cardImage: '/img/lsd-card.jpg',
    heroImage: '/img/lsd-hero.jpg',
    cardDescription:
      'LSD adalah penyakit kulit berbenjol pada sapi yang disebabkan virus dan ditularkan terutama oleh serangga penghisap darah seperti...',
    about:
      'Lumpy Skin Disease (LSD) adalah penyakit menular pada sapi yang disebabkan oleh virus Lumpy Skin Disease Virus (LSDV). Penyakit ini ditandai dengan munculnya benjolan pada kulit, demam, dan penurunan nafsu makan. LSD dapat menyebabkan kerugian bagi peternak karena mengganggu kesehatan sapi serta menurunkan produksi susu dan kualitas kulit.',
    sections: [
      {
        key: 'gejala',
        title: 'Gejala',
        bullets: [
          'Demam tinggi dan tubuh terlihat lemas.',
          'Muncul benjolan keras pada kulit, terutama di kepala, leher, tubuh, dan kaki.',
          'Nafsu makan menurun dan berat badan berkurang.',
          'Pembengkakan pada kaki atau bagian tubuh tertentu.',
          'Produksi susu menurun.',
          'Luka pada kulit yang dapat berkembang menjadi borok dan meninggalkan bekas.'
        ]
      },
      {
        key: 'penyebab',
        title: 'Penyebab',
        bullets: [
          'Infeksi virus LSDV yang menyerang sapi.',
          'Gigitan serangga pengisap darah, seperti lalat dan nyamuk, yang dapat membantu menyebarkan virus.',
          'Kontak dengan lingkungan atau benda yang terkontaminasi dalam kondisi tertentu.',
          'Perpindahan sapi yang terinfeksi dari satu peternakan ke peternakan lain.'
        ]
      },
      {
        key: 'pencegahan',
        title: 'Pencegahan',
        bullets: [
          'Lakukan vaksinasi LSD sesuai arahan petugas kesehatan hewan.',
          'Kendalikan lalat, nyamuk, dan serangga pengisap darah lainnya.',
          'Batasi perpindahan sapi dari peternakan yang terindikasi terinfeksi.',
          'Bersihkan kandang dan peralatan secara rutin.',
          'Periksa kondisi sapi setiap hari dan segera laporkan jika muncul benjolan mencurigakan.'
        ]
      },
      {
        key: 'perawatan',
        title: 'Perawatan',
        bullets: [
          'Pisahkan sapi yang sakit dari sapi sehat untuk mengurangi risiko penyebaran.',
          'Sediakan pakan bergizi dan air bersih agar kebutuhan nutrisi dan cairan tetap terpenuhi.',
          'Jaga kebersihan kandang agar luka tidak mudah mengalami infeksi tambahan.',
          'Lakukan perawatan luka sesuai petunjuk dokter hewan.',
          'Kendalikan serangga pengisap darah yang dapat menyebarkan virus.',
          'Hubungi dokter hewan untuk pemeriksaan dan pemberian obat sesuai kondisi sapi.'
        ]
      }
    ]
  },
  {
    slug: 'scabies',
    name: 'Scabies',
    latin: 'Kudis (Penyakit Kulit akibat Tungau)',
    animal: 'Kambing',
    animalSlug: 'kambing',
    cardImage: '/img/scabies-card.jpg',
    heroImage: '/img/scabies-hero.jpg',
    cardDescription:
      'Scabies adalah penyakit kulit akibat tungau Sarcoptes scabiei. Penyakit ini menyebabkan gatal hebat dan mudah menular antar...',
    about:
      'Scabies adalah penyakit kulit menular yang disebabkan oleh tungau mikroskopis yang hidup di kulit hewan. Penyakit ini sering menyerang kambing dan menyebabkan rasa gatal yang parah, kerontokan bulu, serta kulit bersisik. Jika tidak ditangani, scabies dapat mengganggu kesehatan dan pertumbuhan kambing.',
    sections: [
      {
        key: 'gejala',
        title: 'Gejala',
        bullets: [
          'Rasa gatal berlebihan dan sering menggaruk tubuh.',
          'Kulit kemerahan, menebal, dan bersisik.',
          'Kerontokan bulu pada bagian yang terinfeksi.',
          'Muncul keropeng atau luka akibat garukan.',
          'Kambing menjadi gelisah dan nafsu makan menurun.',
          'Pada kasus berat, kondisi tubuh dan berat badan dapat menurun.'
        ]
      },
      {
        key: 'penyebab',
        title: 'Penyebab',
        intro:
          'Scabies pada kambing umumnya disebabkan oleh tungau Sarcoptes scabiei yang menggali lapisan kulit dan menimbulkan iritasi. Beberapa faktor yang mendukung penyebarannya:',
        bullets: [
          'Kontak langsung dengan kambing yang terinfeksi.',
          'Penggunaan kandang atau peralatan yang tercemar tungau.',
          'Kondisi kandang yang kotor dan kurang terawat.',
          'Kepadatan ternak yang terlalu tinggi sehingga memudahkan penularan.'
        ]
      },
      {
        key: 'pencegahan',
        title: 'Pencegahan',
        bullets: [
          'Jaga kandang tetap bersih, kering, dan tidak terlalu padat.',
          'Periksa kondisi kulit dan bulu kambing secara rutin.',
          'Karantina kambing baru sebelum dicampurkan dengan ternak lain.',
          'Hindari berbagi peralatan yang terkontaminasi tanpa dibersihkan terlebih dahulu.',
          'Segera tangani kambing yang menunjukkan tanda-tanda scabies.'
        ]
      },
      {
        key: 'perawatan',
        title: 'Perawatan',
        bullets: [
          'Pisahkan kambing yang terinfeksi dari kambing sehat.',
          'Hubungi dokter hewan untuk memastikan penyebab penyakit dan menentukan obat antiparasit yang sesuai.',
          'Bersihkan kandang dan peralatan serta lakukan disinfeksi sesuai petunjuk petugas kesehatan hewan.',
          'Jaga kebersihan kulit dan kandang agar luka tidak mengalami infeksi tambahan.',
          'Berikan pakan bergizi dan air bersih untuk mendukung pemulihan.',
          'Periksa kambing lain yang melakukan kontak dengan hewan terinfeksi untuk mendeteksi gejala sejak dini.'
        ]
      }
    ]
  },
  {
    slug: 'orf',
    name: 'Orf',
    latin: 'Ecthyma Contagiosa (Dakangan)',
    animal: 'Kambing',
    animalSlug: 'kambing',
    cardImage: '/img/orf-card.jpg',
    heroImage: '/img/orf-hero.jpg',
    cardDescription:
      'Orf adalah penyakit virus yang menimbulkan keropeng di sekitar bibir dan mulut kambing. Umumnya menyerang anak kambing dan...',
    about:
      'Orf adalah penyakit menular yang disebabkan oleh Orf virus dan sering menyerang kambing serta domba. Penyakit ini menyebabkan luka, keropeng, atau kerak tebal pada kulit, terutama di sekitar bibir dan mulut. Orf juga dapat menular ke manusia melalui kontak langsung dengan luka hewan yang terinfeksi.',
    sections: [
      {
        key: 'gejala',
        title: 'Gejala',
        bullets: [
          'Muncul luka atau benjolan di sekitar bibir dan mulut.',
          'Terbentuk keropeng tebal pada kulit.',
          'Luka dapat muncul di sekitar hidung, puting, atau kaki.',
          'Kambing kesulitan makan jika luka berada di sekitar mulut.',
          'Nafsu makan menurun dan berat badan dapat berkurang.',
          'Anak kambing dapat mengalami gangguan menyusu akibat luka pada mulut.'
        ]
      },
      {
        key: 'penyebab',
        title: 'Penyebab',
        intro: 'Orf disebabkan oleh virus dari genus Parapoxvirus. Penularan dapat terjadi melalui:',
        bullets: [
          'Kontak langsung dengan kambing yang terinfeksi.',
          'Luka kecil pada kulit yang terpapar virus.',
          'Pakan, tempat makan, kandang, atau peralatan yang terkontaminasi.',
          'Kontak dengan keropeng yang mengandung virus.'
        ]
      },
      {
        key: 'pencegahan',
        title: 'Pencegahan',
        bullets: [
          'Jaga kebersihan kandang, tempat makan, dan tempat minum.',
          'Hindari kontak antara kambing sehat dan kambing yang terinfeksi.',
          'Gunakan sarung tangan saat menangani kambing yang sakit.',
          'Periksa kondisi kulit dan mulut kambing secara rutin.',
          'Konsultasikan vaksinasi Orf dengan dokter hewan jika sesuai dengan kondisi peternakan.'
        ]
      },
      {
        key: 'perawatan',
        title: 'Perawatan',
        bullets: [
          'Pisahkan kambing yang sakit untuk mengurangi risiko penularan.',
          'Sediakan pakan yang mudah dimakan jika terdapat luka di sekitar mulut.',
          'Pastikan air minum selalu tersedia agar kambing tidak mengalami kekurangan cairan.',
          'Jaga kebersihan kandang dan peralatan untuk mengurangi penyebaran virus.',
          'Rawat luka sesuai arahan dokter hewan dan jangan mengelupas keropeng secara paksa.',
          'Hubungi dokter hewan jika luka semakin parah, kambing tidak mau makan, atau mengalami kesulitan menyusu.'
        ]
      }
    ]
  },
  {
    slug: 'coccidiosis',
    name: 'Coccidiosis',
    latin: 'Koksidiosis (Berak Darah)',
    animal: 'Ayam',
    animalSlug: 'ayam',
    cardImage: '/img/coccidiosis-card.jpg',
    heroImage: '/img/coccidiosis-hero.jpg',
    cardDescription:
      'Coccidiosis disebabkan parasit Eimeria yang menyerang usus ayam. Penyakit ini sering muncul pada kandang yang lembap dan...',
    about:
      'Coccidiosis (koksidiosis) adalah penyakit pada ayam yang disebabkan oleh parasit protozoa dari genus Eimeria. Parasit ini menyerang saluran pencernaan ayam dan dapat menyebabkan diare, gangguan penyerapan nutrisi, serta penurunan pertumbuhan. Penyakit ini sering terjadi pada ayam yang dipelihara di lingkungan lembap dan kurang terjaga kebersihannya.',
    sections: [
      {
        key: 'gejala',
        title: 'Gejala',
        bullets: [
          'Diare, terkadang disertai darah.',
          'Nafsu makan menurun.',
          'Ayam terlihat lemas dan kurang aktif.',
          'Bulu tampak kusut atau berdiri.',
          'Berat badan sulit bertambah.',
          'Pertumbuhan ayam terhambat.',
          'Pada kasus berat, ayam dapat mengalami dehidrasi hingga kematian.'
        ]
      },
      {
        key: 'penyebab',
        title: 'Penyebab',
        intro:
          'Coccidiosis disebabkan oleh parasit Eimeria yang berkembang di dalam saluran pencernaan ayam. Penularannya dapat terjadi melalui:',
        bullets: [
          'Kotoran yang terkontaminasi: ayam menelan parasit dari kotoran ayam yang terinfeksi.',
          'Pakan dan air minum tercemar: pakan atau air terkontaminasi kotoran yang mengandung parasit.',
          'Kandang lembap dan kotor: kondisi tersebut mendukung perkembangan parasit di lingkungan.',
          'Peralatan kandang tercemar: tempat pakan, tempat minum, atau alas kandang yang tidak dibersihkan dengan baik.'
        ]
      },
      {
        key: 'pencegahan',
        title: 'Pencegahan',
        bullets: [
          'Jaga kandang tetap kering dan bersih.',
          'Bersihkan tempat pakan dan minum secara rutin.',
          'Hindari kepadatan ayam yang berlebihan.',
          'Pastikan air minum tidak tercemar kotoran.',
          'Kelola alas kandang agar tidak lembap.',
          'Terapkan program pencegahan koksidiosis sesuai arahan dokter hewan.'
        ]
      },
      {
        key: 'perawatan',
        title: 'Perawatan',
        bullets: [
          'Pisahkan ayam yang sakit jika memungkinkan untuk memudahkan pemantauan.',
          'Sediakan air minum bersih dan pastikan ayam tetap mendapatkan cairan yang cukup.',
          'Berikan pakan yang sesuai dengan kebutuhan ayam agar asupan nutrisi tetap terpenuhi.',
          'Bersihkan kandang secara rutin dan segera ganti alas kandang yang basah atau tercemar.',
          'Konsultasikan dengan dokter hewan untuk menentukan obat antikoksidia yang tepat sesuai usia, kondisi ayam, dan tujuan pemeliharaan.',
          'Pantau kondisi ayam dan segera cari bantuan jika diare berdarah, kelemahan, atau kematian meningkat.'
        ]
      }
    ]
  }
]

export const getDisease = (slug) => diseases.find((disease) => disease.slug === slug)
