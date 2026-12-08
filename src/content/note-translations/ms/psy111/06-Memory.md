---
course: PSY111
lecture: 6
title: Ingatan
source: 29e28711875f
created: 2026-11-19
---

# 06 Memory (Ingatan)

> [!question] Soalan pembuka
> Kenapa anda hanya ingat bahagian awal apa yang dipelajari tiga minggu lalu? Bahagian yang dilupakan itu **langsung tidak tersimpan**, **tersimpan tetapi sudah hilang**, atau **tersimpan tetapi tidak dapat dicari**?

## Jalan cerita dalam satu ayat

Ingatan ada tiga langkah: **encoding → storage → retrieval**. Sama ada sesuatu melekat atau tidak, bergantung terutamanya pada sama ada maklumat baharu itu **dikaitkan dengan apa yang sudah diketahui** semasa encoding (deep processing / elaborative rehearsal). Semakin banyak kaitan, semakin banyak petunjuk semasa retrieval.

## Gambaran keseluruhan

```mermaid
flowchart LR
    IN[Input deria] --> SM["Sensory memory<br/>iconic ≈0.25s · echoic 2–4s"]
    SM -->|"selective attention<br/>Broadbent filter vs Treisman attenuation"| STM["STM / Working memory<br/>7±2 · 12–30s"]
    STM -->|"maintenance rehearsal (kekal dalam STM)"| STM
    STM -->|"rote learning (lemah)<br/>elaborative rehearsal (kuat)"| LTM[LTM]
    LTM -->|"retrieval: recall / recognition"| OUT[Teringat]
    SM -.->|decay / masking| X1((Lupa))
    STM -.->|decay / interference| X1
    LTM -.->|"interference / retrieval failure"| X1
```

```mermaid
flowchart TD
    LTM[Long-term memory] --> D["Declarative = explicit<br/>sedar, boleh diungkapkan"]
    LTM --> N["Nondeclarative = implicit<br/>tidak sedar, terlihat melalui tingkah laku"]
    D --> E["Episodic<br/>pengalaman peribadi: sarapan apa pagi tadi"]
    D --> S["Semantic<br/>fakta dan pengetahuan: berapa jenis ingatan"]
    N --> P["Motor skills · habits ·<br/>classically conditioned reflexes · kaitan emosi"]
```

## Pasangan yang mudah keliru (perangkap soalan objektif)

| A | B | Cara membezakan |
|---|---|---|
| **Context**-dependent: persekitaran fizikal | **State**-dependent: keadaan fisiologi atau mental | context = latar tempat, state = keadaan diri |
| **Proactive** interference: yang **lama** mengganggu yang baharu | **Retroactive** interference: yang **baharu** mengganggu yang lama | pro = ke depan: yang lama menekan ke depan atas yang baharu; retro = ke belakang: yang baharu menekan balik atas yang lama |
| **Anterograde** amnesia: tidak boleh mengingati perkara baharu **selepas** kecederaan | **Retrograde** amnesia: lupa perkara **sebelum** kecederaan | retro = ke belakang |
| **Recall**: hampir tiada petunjuk (soalan jawapan pendek) | **Recognition**: petunjuknya ialah jawapan itu sendiri (soalan objektif) | sebab itu soalan objektif lebih mudah daripada jawapan pendek |
| **Broadbent** filter: isyarat yang tidak diberi perhatian **disekat** | **Treisman** attenuation: isyarat yang tidak diberi perhatian **dilemahkan** | cocktail party effect menumbangkan filter model |
| **Maintenance** rehearsal: kekal dalam STM | **Elaborative** rehearsal: masuk ke LTM (lebih berkesan) | rote learning = menyumbat ke LTM dengan cara maintenance |
| **Massed** practice: menyumbat semuanya sebelum peperiksaan | **Distributed** practice: ulang kaji berselang (lebih baik) | |
| **Episodic**: pengalaman peribadi | **Semantic**: pengetahuan am | kedua-duanya declarative |
| **H.M.**: hippocampus dibuang melalui pembedahan, tidak dapat mengingati perkara baharu | **Phineas Gage**: batang besi menembusi PFC, personaliti berubah | kesilapan biasa: menyangka H.M. yang kepalanya ditembusi batang besi |

---

## Kandungan mengikut bahagian

> Setiap bahagian hanya menunjukkan isi penting; buka untuk melihat kandungan penuh. `S12` bermaksud slaid ke-12.

### 1. Apa itu ingatan · tiga model `S4–7`

Ingatan ialah sistem yang aktif: encoding (menukar maklumat deria kepada bentuk yang boleh disimpan oleh otak) → storage (menyimpan) → retrieval (mengeluarkan semula).

> [!note]- Tiga model
> - **Information-processing model**: mengibaratkan ingatan seperti komputer memproses maklumat, dalam tiga peringkat (sensory → STM → LTM). Paling berpengaruh, tetapi dikritik kerana melihat ingatan sebagai "kotak-kotak" berasingan, sedangkan kajian menunjukkan ingatan lebih seperti satu kontinum.
> - **Parallel distributed processing (PDP)**: ingatan berlaku **serentak** dalam rangkaian neural yang sangat besar, jadi beberapa aspek sesuatu ingatan boleh diambil sekali gus, dan tindak balas lebih cepat.
> - **Levels-of-processing model**: maklumat yang diproses mengikut **makna** (deep) diingat lebih lama dan lebih kukuh berbanding maklumat yang diproses mengikut **bunyi atau rupa** sahaja (shallow).

- ⚠️ Shallow processing ialah mengikut **rupa** (structural) atau **bunyi** (phonemic). Iconic ialah sensory memory visual, bukan tahap pemprosesan.

### 2. Sensory memory `S11–15`

Maklumat deria mentah hanya kekal untuk masa yang sangat singkat.

| | Iconic (visual) | Echoic (pendengaran) |
|---|---|---|
| Kapasiti | Semua yang boleh dilihat sekali pandang | Apa yang boleh didengar sekelip mata, lebih kecil daripada iconic |
| Tempoh | Kira-kira 0.25 saat | Kira-kira 2–4 saat |

> [!note]- Butiran
> - **Masking**: maklumat dalam iconic memory cepat ditolak keluar oleh maklumat baharu.
> - **Eidetic imagery**: kebolehan yang jarang ditemui untuk mengekalkan imej visual lebih daripada 30 saat (paling lama kira-kira 4 minit), sejelas seolah-olah masih melihatnya. Ia tidak sama dengan "ingatan fotografik".
> - **Kenapa kita perlukan iconic memory?** Ia menampung pergerakan kecil mata supaya dunia kelihatan stabil dan berterusan; ia juga memberi masa kepada otak untuk menentukan sama ada maklumat itu patut masuk ke dalam kesedaran.
> - **Contoh echoic memory dalam kehidupan**: anda sedang termenung dan ibu bertanya sesuatu; anda lambat sedikit bertindak balas, tetapi masih boleh "memainkan semula" apa yang dia katakan.

> [!example]- Kad kajian: Sperling (1960) `S14`
> - **Soalan**: selepas sekali pandang, berapa banyak sebenarnya yang tersimpan dalam iconic memory?
> - **Kaedah**: grid huruf 3×3 dipancarkan sekejap. (a) Peserta melaporkan semua huruf; (b) selepas grid hilang, satu nada dibunyikan, dengan nada berbeza untuk baris berbeza, dan peserta hanya melaporkan baris itu.
> - **Dapatan**: (a) secara purata hanya kira-kira 4 huruf dapat dilaporkan; (b) baris mana pun yang diberi isyarat, ia dapat dilaporkan; semakin lewat nada dibunyikan, semakin sedikit huruf yang dilaporkan.
> - **Jadi**: iconic memory menyimpan **seluruh grid** (kapasiti besar), tetapi pudar dalam masa kurang daripada 1 saat (tempoh sangat singkat). "Hanya 4 huruf dilaporkan" kerana yang lain sudah pudar semasa melaporkan.

### 3. Selective attention: pintu dari sensory memory ke STM `S18`

Menentukan maklumat deria mana yang boleh masuk ke STM.

> [!note]- Dua model + bukti yang menumbangkan salah satunya
> - **Broadbent's filter model**: kesesakan berlaku antara sensory memory dan STM; otak menapis terlebih dahulu apa yang "penting" (seperti triaj di jabatan kecemasan hospital), dan selebihnya **disekat**.
> - **Ia tidak dapat menjelaskan cocktail party effect**: anda sedang asyik berbual dengan kawan, dan seseorang di belakang menyebut nama anda, lalu anda terdengar. Jika bunyi latar sudah disekat, anda tidak mungkin terdengar.
> - **Treisman's attenuation model**: dua peringkat. ① Mula-mula ditapis mengikut ciri fizikal yang mudah; isyarat yang tidak dipilih **dilemahkan** (attenuated) tetapi tidak dipadam; ② hanya yang melepasi "ambang kepentingan" akan diproses. Nama anda penting secara subjektif, jadi ia tetap dapat menembusi walaupun dilemahkan.
> - Contoh: seorang ibu yang sedang tidur terjaga apabila bayinya menangis, tetapi tidak apabila anjing menyalak.

### 4. STM dan working memory `S21–23`

STM: tempat maklumat disimpan sebentar semasa digunakan. **Kapasiti 7±2** (Miller's magic number), **bertahan kira-kira 12–30 saat tanpa diulang**, dikodkan terutamanya dalam bentuk **bunyi**.

> [!note]- Butiran
> - **Digit-span test**: sebutkan satu siri nombor dan minta seseorang mengulanginya mengikut urutan, untuk mengukur kapasiti STM.
> - **Chunking**: menggabungkan maklumat yang berselerak kepada unit yang bermakna membolehkan STM menampung lebih banyak (contohnya membahagikan nombor telefon kepada beberapa bahagian). Kajian baharu mencadangkan bahawa tanpa chunking, kapasiti sebenar mungkin hanya 3–5 item.
> - **Mudah terganggu**: jika diganggu semasa mengira, terpaksa mula semula; maklumat yang melebihi kapasiti juga saling mengganggu.
> - Oleh sebab STM bergantung terutamanya pada bunyi, orang "bercakap sendiri" di dalam kepala.
> - **Maintenance rehearsal**: mengulang maklumat dalam kepala untuk **mengekalkannya dalam STM**.

> [!note]- Working memory (Baddeley & Hitch, 1974)
> - **Konsep baharu** bagi STM: STM bukan sekadar "stor" yang pasif, tetapi satu sistem yang **memproses maklumat secara aktif**.
> - Komponen: **central executive** (bos, menyelaraskan komponen lain), **phonological loop** (bunyi), **visuo-spatial sketchpad** (imej dan ruang), dan **episodic buffer** (menyepadukan maklumat daripada bahagian lain dengan kandungan berkaitan dalam LTM; ditambah oleh Baddeley pada tahun 2000).
> - Contoh: semasa membaca novel, sketchpad membina watak dan latar dalam fikiran, manakala phonological loop "membacakan" dialognya.

### 5. STM → LTM: bagaimana maklumat disimpan `S26`

- **Rote learning**: mengulang dengan maintenance rehearsal untuk menyumbatnya ke dalam LTM. Kurang cekap kerana hanya meninggalkan satu jenis petunjuk (bunyi). Contoh: apakah huruf ke-15 dalam abjad? Kebanyakan orang terpaksa menyanyikannya dari awal.
- **Elaborative rehearsal**: mengaitkan maklumat baharu dengan apa yang sudah diketahui supaya ia bermakna. Ini **menambah retrieval cue**, dan sepadan dengan deep processing dalam levels-of-processing model.
- (Luar silibus) Mengaitkan maklumat dengan **diri sendiri** (self-reference) ialah salah satu bentuk pemprosesan mendalam yang paling kuat.

### 6. LTM: jenis dan susunan `S26–32`

Kapasitinya secara teori tidak terhad, dan penyimpanannya "lebih kurang kekal"; maklumat yang bermakna dan penting disimpan lebih lama. Untuk jenis-jenisnya, lihat rajah struktur LTM di atas.

> [!note]- Butiran nondeclarative (implicit)
> - Tidak memasuki kesedaran, tetapi mempengaruhi tingkah laku, jadi kewujudannya boleh disimpulkan. Contoh: cuba terangkan cara mengikat tali kasut tanpa menggunakan tangan; sekali pandai menunggang basikal, seumur hidup tidak lupa.
> - Pernah takut dengan anjing semasa kecil, tidak ingat peristiwa itu apabila dewasa, tetapi tetap takut anjing: kaitan emosi ialah nondeclarative.
> - **Amygdala** menguruskan kaitan emosi (contohnya takut); **cerebellum** menguruskan refleks terlazim, kemahiran dan tabiat.

> [!note]- Butiran declarative (explicit)
> - **Semantic**: pengetahuan am, biasanya dipelajari melalui pendidikan formal.
> - **Episodic**: pengalaman peribadi yang tidak dapat diketahui terus oleh orang lain. Ia sentiasa dikemas kini dan diubah, dan hanya yang sangat bermakna disimpan dalam jangka panjang.
> - (Catatan pensyarah) Kajian menunjukkan wanita sedikit lebih baik dalam mengingat semula episodic memory, mungkin kerana menggunakan lebih banyak petunjuk bahasa semasa encoding; tiada perbezaan jantina bagi semantic memory.

> [!example]- Kad kajian: semantic network model (Collins & Quillian, 1969) `S31–32`
> - **Soalan**: LTM menyimpan maklumat yang hampir tidak terhad, jadi kenapa retrieval masih begitu cepat?
> - **Kaedah**: peserta menilai pernyataan seperti "Adakah burung kenari seekor burung?" dan "Adakah burung kenari seekor haiwan?", dan masa tindak balas direkodkan.
> - **Dapatan**: menilai "seekor haiwan" lebih lambat daripada menilai "seekor burung".
> - **Jadi**: LTM disusun mengikut makna sebagai satu rangkaian, dan konsep yang berkaitan disimpan "berdekatan". Dari canary ke bird hanya merentas satu nod; ke animal merentas dua. PDP model menambah: seluruh rangkaian diambil secara **selari**.

### 7. Retrieval: bagaimana mengeluarkan semula `S34–38`

**Semakin banyak petunjuk yang dibawa semasa menyimpan, semakin mudah dikeluarkan.** Apabila tidak dapat mengingat, selalunya kerana maklumat itu tidak diproses dengan baik semasa disimpan.

> [!note]- Encoding specificity
> Lebih mudah teringat jika keadaan semasa retrieval sama dengan keadaan semasa ingatan terbentuk.
> - **Context-dependent learning**: **persekitaran fizikal**. Contoh: penyelam yang menghafal perkataan di dalam air mendapat keputusan lebih baik apabila diuji di dalam air (Godden & Baddeley, 1975; slaid tidak menyebut nama mereka); masuk ke bilik lain dan terlupa mahu buat apa, kemudian kembali ke bilik asal dan teringat semula.
> - **State-dependent learning**: **keadaan fisiologi atau mental**. Contoh: ketika marah semasa bertengkar, sangat mudah teringat semua perkara lain yang pernah menyakitkan hati anda tentang orang itu.

- ⚠️ Context / state-dependent ialah dua jenis **encoding specificity**, bukan pengelasan recall.

> [!note]- Recall lwn recognition
> - **Recall**: petunjuk sangat sedikit; anda perlu "menarik" sendiri maklumat itu keluar, seperti soalan jawapan pendek atau isi tempat kosong. Jika gagal, itu **retrieval failure**, contohnya **tip-of-the-tongue (TOT)**: tahu berapa panjang perkataan itu dan huruf apa ia bermula, tetapi tidak dapat menyebutnya. Caranya, berhenti memikirkannya dahulu; otak akan terus mencari di latar belakang, dan perkataan itu akan muncul sendiri sebentar lagi.
> - **Recognition**: petunjuknya ialah jawapan itu sendiri; anda hanya perlu menilai "pernah nampak atau tidak", seperti soalan objektif atau betul/salah. Sangat tepat untuk wajah, tetapi mudah berlaku **false positive** (menyangka kenal padahal tidak pernah nampak), kesilapan yang kerap dilakukan oleh saksi mata.

> [!note]- Serial position effect `S38`
> - Dalam satu siri maklumat, bahagian awal dan akhir lebih diingat berbanding bahagian tengah.
> - **Primacy effect**: maklumat di awal ada lebih banyak masa untuk diulang dan sudah masuk ke LTM.
> - **Recency effect**: maklumat di akhir masih dalam STM, jadi paling mudah diingat jika diingat serta-merta. Kesan ini hilang jika ingatan ditangguhkan.
> - Aplikasi: menjadi calon pertama atau terakhir dalam temu duga lebih mudah diingat; semasa mengulang kaji, potong kandungan kepada bahagian kecil untuk mengurangkan "bahagian tengah".

### 8. Automatic encoding · flashbulb memory `S40`

Sesetengah maklumat masuk ke LTM hampir tanpa usaha, contohnya "sesak atau tidak jalan raya tadi".

> [!note]- Flashbulb memory
> - Peristiwa yang tidak dijangka dan beremosi kuat dikodkan secara automatik, contohnya di mana anda berada semasa mendengar berita besar; termasuk juga pengalaman peribadi, seperti janji temu pertama atau saat yang memalukan.
> - Mekanisme: emosi yang kuat merangsang rembesan hormon, yang menguatkan pembentukan LTM.
> - **Namun**: ingatan ini terasa sangat jelas, tetapi tetap pudar dan diubah seperti ingatan biasa. **Jelas tidak bermakna tepat**, dan ini membawa kepada bahagian seterusnya tentang ingatan yang dibina semula.

### 9. Ingatan dibina semula `S42–43`

Setiap kali diambil semula, ingatan **dibina semula** (constructive processing) dan mungkin diubah oleh maklumat baharu.

> [!note]- Butiran
> - **Hindsight bias**: mengubah ingatan asal dengan maklumat yang diketahui kemudian, lalu menyangka diri "sudah tahu dari awal".
> - **Misinformation effect**: maklumat mengelirukan yang diterima selepas sesuatu peristiwa mengubah ingatan tentang peristiwa itu sendiri.
> - **False memory syndrome**: ingatan yang salah atau palsu terbentuk melalui sugesti orang lain (selalunya dalam keadaan hipnosis). Tetapi ingatan palsu **mesti kelihatan munasabah** untuk mudah terbentuk.

> [!example]- Kad kajian: Pezdek & Hodge (1999)
> - **Soalan**: bolehkah sebarang ingatan palsu ditanam?
> - **Kaedah**: kanak-kanak diberi 5 huraian peristiwa zaman kanak-kanak dan diberitahu semuanya benar, padahal 2 daripadanya palsu: satu munasabah (sesat di pusat beli-belah), satu tidak munasabah.
> - **Dapatan**: peristiwa palsu yang munasabah lebih mudah "diingati".
> - **Jadi**: ingatan palsu mesti **kelihatan seperti mungkin pernah berlaku**. Namun, kajian kemudian mendapati maklum balas palsu juga boleh menjadikan peristiwa yang tidak munasabah terasa "munasabah".

### 10. Lupa `S44–49`

> [!example]- Kad kajian: lengkung lupaan Ebbinghaus `S45–46`
> - **Soalan**: lupa berlaku mengikut corak apa?
> - **Kaedah**: menggunakan suku kata tanpa makna (contohnya GEX, WOL) untuk mengelakkan bantuan daripada kaitan bahasa, dia menghafal satu senarai dan menguji diri selepas tempoh berbeza.
> - **Dapatan**: lupa berlaku **paling cepat dalam satu jam pertama** selepas belajar, kemudian menjadi stabil.
> - **Jadi**: ulang kaji berselang (distributed practice) lebih berkesan daripada menyumbat semuanya sebelum peperiksaan (massed practice / cramming).

**Empat punca lupa**:

| Punca | Maksud | Berlaku terutamanya dalam |
|---|---|---|
| Encoding failure | Langsung tidak disimpan (tidak diberi perhatian atau terganggu) | Contoh: apakah model 5 buah kereta yang anda lalui di jalan tadi? |
| Decay / disuse | Kesan ingatan pudar kerana lama tidak digunakan | Sensory, STM; LTM dijelaskan dengan disuse, tetapi tidak dapat menjelaskan ingatan yang masih boleh diingat bertahun-tahun kemudian |
| Interference | proactive: yang lama mengganggu yang baharu (nombor telefon lama); retroactive: yang baharu mengganggu yang lama | LTM |
| Retrieval failure | Tersimpan, tetapi tidak dapat dicari (TOT) | LTM |

> [!note]- Tambahan
> - **Adaptive forgetting**: menekan maklumat yang tidak lagi diperlukan menjadikan maklumat yang diperlukan lebih mudah diambil. Lupa ada gunanya.
> - **Hyperthymesia**: kebolehan mengingat setiap hari dalam hidup dengan sangat terperinci.

### 11. Asas neural ingatan `S50–58`

**Hippocampus membentuk declarative memory jangka panjang yang baharu**: ayat paling penting dalam bahagian ini.

> [!note]- Pembahagian tugas kawasan otak `S52`
> | Kawasan otak | Fungsi |
> |---|---|
> | Hippocampus | Membentuk ingatan semantic dan episodic yang baharu |
> | Amygdala | Membentuk ingatan emosi yang baharu |
> | Cerebellum, motor cortex | Menyimpan ingatan procedural (kemahiran) |
> | Prefrontal cortex | STM |
> | Frontal lobe | Menyimpan ingatan semantic dan episodic |
> | Temporal lobe | Membentuk dan menyimpan ingatan semantic dan episodic; terlibat dalam pemprosesan maklumat baharu dalam STM |
> | Posterior parietal cortex | Mengambil semula ingatan episodic |

> [!note]- Consolidation · LTP
> - **Consolidation**: perubahan struktur dan fungsi neuron semasa ingatan terbentuk. Yang cepat mengambil beberapa minit (mengingati nama); yang perlahan mengambil bertahun-tahun (mempelajari bahasa). **Tidur** sangat penting untuknya.
> - **Long-term potentiation (LTP)**: rangsangan berulang mengubah bilangan dan kepekaan reseptor pada sinaps; sebahagian daripada consolidation.

> [!example]- Kad kajian: Pesakit H.M. `S55`
> - **Latar belakang**: epilepsi teruk; kedua-dua hippocampus dan struktur lobus temporal medial di sebelahnya dibuang.
> - **Dapatan**: dia tidak lagi dapat membentuk ingatan declarative baharu (semantic dan episodic kedua-duanya tidak boleh), tetapi **ingatan nondeclarative-nya masih baik**.
> - **Jadi**: ① hippocampus ialah kunci pembentukan ingatan declarative baharu; ② declarative dan nondeclarative ialah **dua sistem yang berasingan**, dan inilah bukti LTM perlu dibahagikan kepada dua jenis utama.

- ⚠️ Jangan keliru dengan **Phineas Gage**: kepala Gage ditembusi batang besi, PFC tercedera dan personalitinya berubah ([[11-Anatomy of the Nervous System]]); hippocampus H.M. dibuang melalui **pembedahan**, dan dia tidak dapat mengingati perkara baharu.

> [!note]- Amnesia `S56–58`
> - **Retrograde amnesia**: lupa perkara **sebelum** kecederaan. Biasa berlaku selepas kemalangan dan rawatan elektrokonvulsif, kerana consolidation terganggu. Analogi: komputer menyimpan secara automatik setiap 5 minit, jadi apabila ia tergantung, kerja 5 minit terakhir hilang.
> - **Anterograde amnesia**: tidak dapat membentuk ingatan jangka panjang baharu **selepas** kecederaan; mungkin disebabkan kerosakan hippocampus (contohnya H.M.).
> - **Alzheimer's disease**: jenis demensia paling biasa dalam kalangan warga emas. Anterograde amnesia muncul dahulu, kemudian retrograde juga. Pada peringkat awal, neuron yang menghasilkan acetylcholine dalam hippocampus merosot. Ubat hanya boleh melambatkannya, tidak dapat memulihkannya. Faktor risiko: kolesterol tinggi, tekanan darah tinggi, merokok, obesiti, diabetes jenis 2, kurang bersenam.
> - **Infantile amnesia**: tidak dapat mengingat apa-apa sebelum umur 3 tahun. Ingatan terawal mungkin implicit dan sukar disedari; ingatan explicit hanya terbentuk selepas hippocampus matang dan kebolehan bahasa muncul.

---

## Kaitan dengan bab lain

- **[[12-Sensation and Perception]]**: sensory memory ialah pintu masuk persepsi; bottom-up / top-down processing tergolong dalam bab itu.
- **[[07-08 Learning]]**: classically conditioned reflexes disimpan dalam nondeclarative memory.
- **[[10-Nerve Cells and Synapses]]**: glutamate terlibat dalam pembelajaran, pembentukan ingatan dan synaptic plasticity; ACh dalam hippocampus terlibat dalam ingatan, sebab itu kemerosotan awal neuron ACh dalam Alzheimer's menjejaskan ingatan (slaid Synapses S31–32). LTP ialah keplastikan pada peringkat sinaps.
- **[[11-Anatomy of the Nervous System]]**: lokasi hippocampus, amygdala dan cerebellum.
- **[[05-Motivation and Emotion]]**: amygdala dan emosi; mekanisme emosi di sebalik flashbulb memory; tekanan menjejaskan ingatan (`S36`).

## Gunakan semasa belajar

- **Soalan objektif menguji recognition; soalan jawapan pendek menguji recall.** Recall lebih sukar, jadi menutup nota dan menerangkannya sendiri lebih berkesan daripada membaca nota. Membaca nota hanyalah recognition, dan mudah membuatkan kita menyangka sudah faham.
- **Jangan selalu mula mengulang kaji dari muka surat pertama** (serial position effect): bahagian tengah paling mudah terabai, jadi cuba mulakan dari bahagian tengah atau akhir.
- **Mengulang kaji selama beberapa hari lebih baik daripada menyumbat semuanya pada malam sebelum peperiksaan** (distributed practice; lihat lengkung lupaan Ebbinghaus).
- **Kaitkan konsep baharu dengan apa yang sudah dipelajari**, contohnya dengan memautkan nota antara satu sama lain dan memberi contoh daripada kehidupan sendiri. Itulah elaborative rehearsal: semakin banyak kaitan, semakin banyak retrieval cue.

## Soalan lanjutan

> [!question]- Adakah working memory dan STM perkara yang sama?
> Kedua-duanya merujuk kepada ingatan singkat yang sama, tetapi dilihat secara berbeza. STM tradisional seperti sebuah **stor**: maklumat dimasukkan dan menunggu untuk diulang atau hilang. Working memory Baddeley & Hitch melihatnya sebagai sebuah **meja kerja**: maklumat diproses secara aktif di situ, seperti mengira dalam kepala atau memahami ayat sambil membaca. Jadi working memory dianggap konsep baharu bagi STM, bukan sistem lain yang berasingan.

> [!question]- Bolehkah nondeclarative memory dibahagikan lagi?
> Boleh. Tiga jenis yang biasa: **procedural memory** (kemahiran dan tabiat, contohnya menaip, menunggang basikal), **tindak balas terlazim** (contohnya rasa tegang apabila terhidu bau klinik pergigian), dan **priming** (maklumat yang pernah ditemui membuatkan kita lebih cepat mengenal pasti perkara berkaitan tanpa disedari).
> Cara mudah mengingat: declarative ialah apa yang boleh "diceritakan" (pengetahuan + pengalaman); nondeclarative ialah apa yang tidak boleh diceritakan tetapi boleh "dilakukan" (kemahiran + tindak balas terlazim).

> [!question]- Kenapa "istana ingatan" (method of loci) berkesan?
> Caranya, bayangkan anda berjalan melalui tempat yang sangat biasa, dan "letakkan" setiap perkara yang perlu diingat di tempat-tempat sepanjang laluan itu; semasa mengingat, berjalan semula di dalam fikiran. Ia mengikat setiap item pada lokasi dan imej yang khusus, sama seperti menambah **retrieval cue** (bahagian 7). Ia juga satu bentuk elaborative rehearsal: maklumat baharu disambungkan kepada sesuatu yang sudah diingat dengan kukuh.

> [!question]- Adakah pakar mempunyai ingatan yang lebih baik dalam semua perkara?
> Tidak. Chase & Simon (1973) meminta pemain catur handalan dan pemain baharu melihat papan catur selama beberapa saat, kemudian menyusunnya semula: bagi kedudukan permainan sebenar, pemain handalan jauh lebih baik; apabila buah catur disusun secara rawak, kelebihan mereka hampir hilang dan prestasinya lebih kurang sama dengan pemain baharu. Kekuatan pemain handalan ialah **chunking**: mereka melihat sekumpulan buah catur sebagai satu kedudukan yang biasa (schema), dan mengingat satu bahagian besar sekali gus. Kelebihan ingatan hanya muncul dalam bidang yang mereka kuasai.

> [!question]- Ingatan yang sudah diubah oleh maklumat mengelirukan, bolehkah versi asalnya dipulihkan?
> Satu analogi yang biasa: ingatan seperti segelas air, dan maklumat baharu seperti cat yang dititiskan ke dalamnya. Sekali bercampur, sangat sukar untuk memisahkan semula air yang asal. Inilah constructive processing dan misinformation effect (bahagian 9): orang biasanya tidak dapat membezakan butiran mana yang asal dan mana yang ditambah kemudian. Sebab itu keterangan saksi mata perlu diambil seawal mungkin, dengan soalan yang tidak memberi sugesti.

## Istilah

- **Encoding** :: menukar maklumat deria kepada bentuk yang boleh disimpan oleh otak
- **Storage** :: menyimpan maklumat
- **Retrieval** :: mengeluarkan semula maklumat yang tersimpan
- **Iconic memory** :: sensory memory visual: kapasiti besar, pudar dalam masa kurang daripada 1 saat
- **Echoic memory** :: sensory memory pendengaran, kira-kira 2–4 saat
- **Selective attention** :: menentukan maklumat deria mana yang boleh masuk ke STM
- **Cocktail party effect** :: terdengar nama sendiri dalam bunyi yang tidak diberi perhatian; menumbangkan filter model Broadbent
- **Short-term memory (STM)** :: kapasiti 7±2, kira-kira 12–30 saat tanpa diulang, dikodkan terutamanya dalam bentuk bunyi
- **Working memory** :: Baddeley & Hitch: STM yang memproses maklumat secara aktif, diselaraskan oleh central executive
- **Central executive** :: "bos" working memory: mengagihkan perhatian dan menyelaraskan komponen lain
- **Chunking** :: menggabungkan maklumat yang berselerak kepada unit bermakna untuk memuatkan lebih banyak dalam STM
- **Maintenance rehearsal** :: mengulang dalam kepala untuk mengekalkan maklumat dalam STM
- **Elaborative rehearsal** :: mengaitkan maklumat baharu dengan pengetahuan sedia ada, lalu memasukkannya ke LTM
- **Levels-of-processing model** :: pemprosesan mengikut makna (deep) lebih kukuh berbanding mengikut rupa atau bunyi (shallow)
- **Declarative memory** :: ingatan sedar yang boleh diungkapkan: episodic + semantic
- **Episodic memory** :: pengalaman peribadi, ada masa dan tempat
- **Semantic memory** :: pengetahuan am dan fakta
- **Nondeclarative memory** :: tidak sedar, terlihat melalui tingkah laku: procedural (kemahiran), priming, tindak balas emosi terlazim
- **Encoding specificity** :: lebih mudah teringat jika keadaan semasa retrieval sama dengan semasa encoding
- **Context-dependent learning** :: lebih mudah mengingat dalam persekitaran fizikal yang sama
- **State-dependent learning** :: lebih mudah mengingat dalam keadaan fisiologi atau mental yang sama
- **Primacy effect** :: bahagian awal senarai diingat dengan baik, kerana lebih banyak diulang dan sudah masuk ke LTM
- **Recency effect** :: bahagian akhir senarai diingat dengan baik, kerana masih dalam STM; hilang jika ingatan ditangguhkan
- **Flashbulb memory** :: ingatan yang jelas tentang peristiwa beremosi kuat; jelas tidak bermakna tepat
- **Misinformation effect** :: maklumat mengelirukan selepas peristiwa mengubah ingatan tentang peristiwa itu
- **Proactive interference** :: ingatan lama mengganggu pembelajaran baharu
- **Retroactive interference** :: pembelajaran baharu mengganggu ingatan lama
- **Retrieval failure** :: ingatan tersimpan tetapi tidak dapat dikeluarkan, contohnya tip-of-the-tongue
- **Consolidation** :: perubahan struktur dan fungsi neuron semasa ingatan terbentuk; tidur sangat penting
- **Long-term potentiation (LTP)** :: rangsangan berulang mengubah bilangan dan kepekaan receptor pada synapse
- **Retrograde amnesia** :: lupa perkara sebelum kecederaan
- **Anterograde amnesia** :: tidak dapat membentuk ingatan jangka panjang baharu selepas kecederaan

---

## Uji diri

> Cuba jawab sendiri dahulu, kemudian buka untuk melihat jawapan.

**Q1.** Ming menghafal nota di perpustakaan, dan peperiksaannya juga diadakan di perpustakaan; keputusannya lebih baik berbanding diuji di tempat lain. Ini ialah:
A. State-dependent learning　B. Context-dependent learning　C. Proactive interference　D. Recency effect

> [!success]- Jawapan
> **B**. Perpustakaan ialah **persekitaran fizikal**. Jika soalannya ditukar kepada "minum kopi semasa menghafal, dan juga minum kopi semasa peperiksaan", itu state-dependent.

**Q2.** Anda sudah bertukar nombor telefon baharu, tetapi setiap kali memberikannya, nombor lama yang terkeluar dahulu. Ini ialah:
A. Retroactive interference　B. Proactive interference　C. Encoding failure　D. Decay

> [!success]- Jawapan
> **B**. Yang **lama** mengganggu yang baharu, jadi ia proactive.

**Q3.** Kesimpulan utama eksperimen partial-report Sperling ialah:
A. Kapasiti iconic memory kira-kira 4 item　B. Kapasiti iconic memory besar tetapi tempohnya sangat singkat　C. Echoic memory bertahan lebih lama daripada iconic memory　D. Perhatian menentukan kapasiti iconic memory

> [!success]- Jawapan
> **B**. A ialah dapatan luaran whole-report, iaitu salah faham yang ditumbangkan oleh partial report. C memang betul, tetapi bukan kesimpulan eksperimen ini.

**Q4.** Fenomena manakah yang paling langsung mencabar filter model Broadbent?
A. Chunking　B. Cocktail party effect　C. Masking　D. Tip-of-the-tongue

> [!success]- Jawapan
> **B**. Semasa asyik berbual, anda masih boleh terdengar seseorang di belakang menyebut nama anda: isyarat yang tidak diberi perhatian tidak disekat sepenuhnya, cuma dilemahkan (attenuation model Treisman). Chunking, masking dan tip-of-the-tongue tiada kaitan dengan penapisan perhatian.

**Q5.** Selepas hippocampus H.M. dibuang, kebolehan manakah yang paling mungkin **kekal**?
A. Mengingati nama orang yang baru dikenali　B. Mengingati sarapan pagi tadi　C. Mempelajari kemahiran tangan baharu melalui latihan　D. Mempelajari fakta sejarah baharu

> [!success]- Jawapan
> **C**. Motor skill ialah ingatan nondeclarative. A, B dan D semuanya memerlukan pembentukan ingatan declarative baharu.

**Q6.** Selepas kemalangan kereta, seseorang tidak dapat mengingat apa yang berlaku beberapa jam sebelum kemalangan, tetapi dapat mengingat apa yang berlaku semasa di hospital seperti biasa. Ini ialah:
A. Anterograde amnesia　B. Retrograde amnesia　C. Infantile amnesia　D. Alzheimer's disease

> [!success]- Jawapan
> **B**. Yang dilupakan ialah perkara **sebelum**; consolidation terganggu.

**Latihan jawapan pendek**: gunakan levels-of-processing model untuk menjelaskan kenapa "mengaitkan pengetahuan baharu dengan pengalaman sendiri" lebih melekat berbanding "menyalin berulang kali". Gunakan tiga istilah: elaborative rehearsal, maintenance rehearsal dan retrieval cue.

> [!success]- Isi penting
> Menyalin berulang kali ialah shallow processing / maintenance rehearsal (rote learning): hanya memproses rupa atau bunyi, meninggalkan sangat sedikit retrieval cue, jadi semasa retrieval hampir perlu menghasilkan semula bulat-bulat. Mengaitkan dengan pengalaman sendiri ialah deep processing / elaborative rehearsal: memproses makna dan menyambungkan maklumat baharu kepada rangkaian pengetahuan sedia ada, menghasilkan banyak retrieval cue, jadi lebih mudah diambil semula dan bertahan lebih lama.
