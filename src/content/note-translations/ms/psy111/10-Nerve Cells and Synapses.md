---
course: PSY111
lecture: 10
title: Sel Saraf dan Sinaps
source: b2709f666b8a
created: 2026-11-19
---

# 10 Nerve Cells and Synapses (Sel Saraf dan Sinaps)

> [!question] Soalan pembuka
> Jari anda tersentuh kuali panas, dan dalam masa kurang sesaat anda sudah menarik tangan. **Di dalam satu neuron**, isyarat itu bersifat elektrik; **di antara dua neuron**, ia bersifat kimia. Bagaimana setiap bahagian ini berlaku? Dan bagaimana neuron seterusnya memutuskan "sama ada mahu terus menghantarnya"?

## Jalan cerita dalam satu ayat

**Di dalam neuron, ia elektrik**: rangsangan mencapai threshold → Na⁺ masuk, K⁺ keluar → action potential yang all-or-none melompat di sepanjang axon satu demi satu bahagian. **Di antara neuron, ia kimia**: Ca²⁺ masuk → exocytosis membebaskan neurotransmitter → neurotransmitter terikat pada reseptor, menghasilkan EPSP atau IPSP → hanya apabila semuanya terkumpul hingga mencapai threshold barulah neuron seterusnya mencetuskan isyarat.

## Gambaran keseluruhan

```mermaid
flowchart LR
    subgraph E1["Di dalam neuron: isyarat elektrik"]
        DEN["Dendrite<br/>menerima"] --> SOMA["Soma"]
        SOMA --> HIL["Axon hillock<br/>action potential bermula di sini"]
        HIL -->|"saltatory conduction"| TER["Axon terminal"]
    end
    subgraph E2["Di antara neuron: isyarat kimia"]
        CLEFT["Synaptic cleft"] -->|"terikat pada receptor sites"| POST["Postsynaptic neuron<br/>EPSP atau IPSP"]
    end
    TER -->|"Ca²⁺ masuk → exocytosis"| CLEFT
    POST -->|"summation mencapai threshold"| NEXT["Action potential seterusnya"]
    CLEFT -.->|"reuptake · enzymatic degradation · diffusion"| OFF(("Dibersihkan"))
```

```mermaid
flowchart LR
    R["Resting −70 mV<br/>pump sentiasa mengekalkan beza kepekatan<br/>saluran tertutup"] -->|"rangsangan mencapai threshold<br/>saluran terbuka"| D["Depolarization<br/>Na⁺ menerpa masuk → +40 mV"]
    D -->|"puncak: saluran Na⁺ terus tertutup<br/>saluran K⁺ masih terbuka"| RE["Repolarization<br/>K⁺ menerpa keluar, potensi turun semula"]
    RE --> HY["Hyperpolarization<br/>turun di bawah −70<br/>saluran K⁺ tertutup"]
    HY -->|"pump memulihkan taburan ion"| R
```

> [!tip] Empangan dan pintu air
> **Pump ibarat mengepam air naik ke empangan**: ia menggunakan ATP dan bekerja sepanjang masa, menimbun Na⁺ di luar. **Rangsangan yang mencapai threshold ibarat membuka pintu air**: Na⁺ menerpa masuk sendiri mengikut kecerunan, tanpa menggunakan tenaga. Beza kepekatan hanya menentukan "ke arah mana ia mengalir selepas pintu dibuka"; **yang menentukan bila pintu dibuka ialah threshold**.

## Pasangan yang mudah keliru (perangkap soalan objektif)

| A | B | Cara membezakan |
|---|---|---|
| **Depolarization**: Na⁺ masuk, menjadi positif | **Repolarization / hyperpolarization**: K⁺ keluar, kembali negatif dan di bawah −70 | Na⁺ masuk = naik; K⁺ keluar = turun |
| **Absolute** refractory: sekuat mana pun rangsangan, tidak berkesan | **Relative** refractory: perlukan rangsangan yang lebih kuat daripada biasa | |
| **Afferent** = sensory, membawa maklumat **masuk** ke CNS | **Efferent** = motor, membawa arahan **keluar** dari CNS | **SAME**: Sensory Afferent, Motor Efferent; a = arrive, e = exit |
| **Oligodendrocytes**: myelin dalam CNS; kerosakan biasanya kekal | **Schwann cells**: myelin dalam PNS; boleh bersambung semula dan pulih | |
| **Action potential**: all-or-none | **PSP (EPSP/IPSP)**: graded, boleh terkumpul | hanya action potential yang all-or-none |
| **EPSP**: ion positif masuk, depolarization, pemecut | **IPSP**: K⁺ keluar atau Cl⁻ masuk, hyperpolarization, brek | |
| **Temporal** summation: berulang di tempat yang sama dalam masa singkat | **Spatial** summation: input dari tempat berbeza pada masa yang sama | temporal = masa, spatial = ruang |
| **Exocytosis**: neurotransmitter dibebaskan | **Reuptake**: neurotransmitter diambil semula | exo = ke luar |
| **Agonist**: meniru atau menguatkan (benzodiazepine → GABA) | **Antagonist**: menyekat atau melemahkan (ubat antipsikotik → dopamine) | SSRI dan MAOI bukan kedua-duanya: ia mengubah **jumlah** neurotransmitter |
| **Ionotropic**: membuka saluran secara langsung, <1 ms, sangat singkat | **Metabotropic**: G-protein + second messenger, kira-kira 30 ms kemudian, bertahan beberapa saat hingga minit | ionotropic cepat, untuk penglihatan; metabotropic perlahan, untuk rasa, bau, perhatian |
| **Glutamate**: pengujaan utama | **GABA**: perencatan utama | |
| **Neurotransmitter**: merentas sinaps, cepat, setempat | **Hormone**: dibawa oleh darah, mempengaruhi banyak organ, berpanjangan | |
| **Sherrington**: menyimpulkan synapse dan summation daripada refleks anjing | **Loewi**: membuktikan penghantaran sinaps bersifat kimia | Sherrington asalnya menyangka ia elektrik |

---

## Kandungan mengikut bahagian

> Setiap bahagian hanya menunjukkan isi penting; buka untuk melihat kandungan penuh. `N8` = slaid ke-8 Nerve Cells and Impulses, `S8` = slaid ke-8 Synapses.

## Bahagian A: Nerve Cells and Impulses

### 1. Pengenalan `N4–6`

- **Santiago Ramón y Cajal** (1852–1934) orang pertama yang mencadangkan bahawa sel-sel sistem saraf adalah **terpisah antara satu sama lain**, bukan bercantum.
- Sistem saraf = **CNS** (otak + saraf tunjang) + **PNS** (bahagian lain di seluruh badan).
- Dua jenis utama sel dalam sistem saraf: **neuron** (menerima dan menghantar maklumat) dan **glial cells** (struktur sokongan utama).

### 2. Struktur neuron `N8`

| Bahagian | Fungsi |
|---|---|
| **Dendrites** | Menerima maklumat daripada neuron lain |
| **Soma** (cell body) | Memastikan sel terus hidup |
| **Nucleus** | Di dalam soma; mengandungi kromosom |
| **Axon hillock** | Bonjolan tempat axon keluar dari soma; **action potential bermula di sini** (N34) |
| **Axon** | Membawa maklumat dari soma ke axon terminals |
| **Myelin sheath** | Lapisan lemak yang membalut axon: menebat, melindungi, mempercepat konduksi |
| **Axon terminals** | Di **hujung** axon, bertanggungjawab berkomunikasi dengan sel lain; vesikel yang mengandungi neurotransmitter berada di sini |
| **Membrane** | Memisahkan bahagian dalam sel daripada bahagian luar |

**Arah isyarat**: dendrite (menerima) → soma → axon hillock → axon → axon terminal (menghantar)

### 3. Tiga jenis neuron `N10–15`

Hanya neuron dalam **saraf tunjang** yang boleh dibahagikan dengan jelas kepada tiga jenis; terlalu banyak jenis neuron dalam otak untuk dikelaskan dengan mudah, jadi kita hanya boleh katakan sesetengah kawasan otak menguruskan pemprosesan deria dan sesetengahnya pemprosesan motor (S1).

| | Arah | Nama lain |
|---|---|---|
| **Sensory neuron** | Dari organ deria → CNS. Contoh: ia yang pertama mencetuskan isyarat apabila tersentuh kuali panas | **Afferent** (menerima maklumat) |
| **Interneuron** | Di **tengah saraf tunjang**; menerima maklumat daripada sensory neuron, kemudian memberi arahan kepada otot melalui motor neuron; juga membentuk sebahagian besar neuron dalam otak | |
| **Motor neuron** | Dari CNS → otot (otot rangka dan otot licin, contohnya perut); mengawal semua pergerakan otot secara langsung | **Efferent** (menghantar maklumat) |

### 4. Glial cells `N16–21`

| Jenis | Fungsi |
|---|---|
| **Astrocytes** | Menyelaraskan aktiviti axon; membersihkan sisa selepas neuron mati; mengawal aliran darah ke setiap kawasan otak, mengembangkan salur darah untuk membawa lebih banyak nutrien apabila aktiviti otak meningkat |
| **Microglia** | Membuang sisa, virus, kulat dan **mikroorganisma** berbahaya lain, seperti sistem imun |
| **Oligodendrocytes** (CNS) | Membentuk myelin sheath; kerosakan **lebih mungkin kekal** |
| **Schwann cells** (PNS) | Membentuk myelin sheath; **boleh bersambung semula dan pulih** selepas rosak |
| **Radial glia** | Membimbing penghijrahan neuron dan pertumbuhan axon serta dendrite semasa perkembangan awal otak; selepas perkembangan tamat, kebanyakannya menjadi neuron dan sebahagiannya menjadi glial cells lain |

### 5. Membran sel, saluran dan pump `N23–24`

- Membran sel bersifat **semipermeable** (separa telap): sesetengah molekul boleh melaluinya dengan bebas, sesetengahnya perlukan **saluran** atau **pump** untuk keluar masuk.
- Banyak saluran adalah **gated**: terbuka atau tertutup bergantung pada keadaan, contohnya **voltan**. Ion tertentu hanya boleh melaluinya apabila saluran terbuka.
- **Sodium-potassium pump**: setiap pusingan mengepam **3 Na⁺ keluar dan 2 K⁺ masuk**, dan memerlukan **ATP**.

### 6. Resting potential `N25–27`

Keadaan neuron apabila tidak mencetuskan isyarat: **−70 mV**, bahagian dalam sel lebih negatif daripada bahagian luar.

| Di dalam sel | Di luar sel |
|---|---|
| Lebih banyak anion bercas negatif | Lebih banyak **Na⁺** |
| Lebih banyak **K⁺** | Lebih banyak Cl⁻ |

Saluran Na⁺ dan K⁺ kedua-duanya tertutup (nota slaid: sesetengah sumber mengatakan saluran K⁺ separa terbuka). Perbezaan cas ini ialah **potensi**, seperti busur yang ditarik tegang, bersedia untuk mencetuskan isyarat dengan pantas.

> [!question]- Kenapa bahagian dalam sel negatif semasa rehat?
> (Tambahan pengetahuan am) Setiap pusingan, pump menghantar keluar **3 cas positif** dan hanya membawa masuk **2 cas positif**, jadi bahagian dalam kehilangan 1 cas **positif** secara bersih; ditambah pula dengan banyak molekul besar bercas negatif yang memang ada di dalam sel, maka bahagian dalam menjadi lebih negatif.

### 7. Action potential `N28–33`

Action potential ialah impuls saraf: cas di dalam axon **bertukar dari negatif kepada positif**. Setiap action potential mengambil masa kira-kira **1 milisaat**, dan biasanya dicetuskan berturut-turut dengan pantas.

| Peringkat | Apa yang berlaku | Potensi |
|---|---|---|
| Resting | Pump sentiasa mengekalkan beza kepekatan; saluran tertutup | −70 mV |
| Mencapai threshold | Rangsangan daripada neuron lain cukup kuat; saluran Na⁺ dan K⁺ terbuka | |
| **Depolarization** | **Na⁺ menerpa masuk**, bahagian dalam sel menjadi positif | +40 mV (nota: ada buku menulis +30) |
| Puncak | **Saluran Na⁺ terus tertutup**; saluran K⁺ masih terbuka | |
| **Repolarization → hyperpolarization** | **K⁺ menerpa keluar**, potensi turun semula hingga di bawah −70, kemudian saluran K⁺ tertutup | Di bawah −70 |
| Set semula | Pump memulihkan taburan ion | Kembali ke −70 |

> [!note]- Threshold · all-or-none · pengekodan kekuatan
> - **Threshold of excitement**: melebihi paras ini, sebarang rangsangan akan menyebabkan depolarization berskala besar; jika tidak mencapainya, tiada action potential.
> - **All-or-none**: sama ada dicetuskan sepenuhnya, atau langsung tidak dicetuskan.
> - Action potential bagi neuron yang sama **mempunyai kekuatan dan kelajuan yang sama**. Jadi rangsangan yang kuat tidak menghasilkan action potential yang lebih besar atau lebih cepat; sebaliknya kekuatan dibezakan melalui **kadar pencetusan** dan **bilangan neuron yang terlibat**.

> [!note]- Refractory period
> Selepas action potential, ada satu tempoh neuron sukar dicetuskan semula:
> - **Absolute refractory period**: sekuat mana pun rangsangan, action potential tidak mungkin dihasilkan.
> - **Relative refractory period**: perlukan rangsangan yang lebih kuat daripada biasa.
> - Slaid tidak menandakan kedudukannya. (Buku teks umum) Tempoh absolute lebih kurang dari depolarization hingga sebahagian besar repolarization, ketika saluran Na⁺ baru tertutup dan belum boleh dibuka semula; tempoh relative lebih kurang fasa hyperpolarization yang naik semula ke −70.

### 8. Konduksi action potential `N34–36`

- Action potential bermula di **axon hillock**. Selepas Na⁺ masuk di satu titik, ion positif mengalir di dalam axon ke kawasan bersebelahan, menyebabkan bahagian membran seterusnya sedikit terdepolarisasi → mencapai threshold → saluran Na⁺ voltage-gated di situ terbuka. Ibarat **menolak domino**: setiap bahagian menghasilkan semula satu action potential yang lengkap, jadi isyarat tidak menjadi lemah apabila sampai ke hujung.
- **Myelin sheath** menjadikannya lebih cepat. Di antara segmen myelin ada ruang yang tidak dibalut, dipanggil **nodes of Ranvier**. Action potential hanya dijana semula di setiap node, jadi ia nampak seperti **melompat** dari satu node ke node seterusnya: inilah **saltatory conduction**.

> [!note]- Nota penceramah: myelin juga menjimatkan tenaga `N36`
> Dalam axon tanpa myelin, Na⁺ perlu masuk di setiap titik dan kemudian dipam keluar semula. Dalam axon bermyelin, Na⁺ hanya masuk di nodes, jadi kerja pump jauh lebih sedikit.

---

## Bahagian B: Synapses

### 9. Apa itu synapse `S5–6`

Neuron berkomunikasi di persimpangan yang dipanggil **synapse** dengan **menghantar bahan kimia**.
- **Presynaptic neuron**: neuron yang menghantar mesej
- **Postsynaptic neuron**: neuron yang menerima mesej

### 10. Sherrington: menyimpulkan synapse daripada refleks `S7–12`

> [!example]- Kad kajian: Sherrington (1906)
> - **Soalan**: bagaimana neuron berkomunikasi antara satu sama lain?
> - **Kaedah**: mengkaji **refleks anjing** (tindak balas otot automatik terhadap rangsangan), dan mencipta perkataan "synapse".
> - **Dapatan** (tiga pemerhatian):
>   1. Refleks **lebih perlahan** daripada konduksi di sepanjang axon: axon kira-kira 40 m/s, tetapi melalui arka refleks kadangkala hanya 15 m/s atau lebih perlahan, dan kurang konsisten.
>   2. Beberapa rangsangan lemah yang muncul pada **masa yang sedikit berbeza** atau **tempat yang sedikit berbeza** menghasilkan refleks yang lebih kuat daripada satu rangsangan.
>   3. Apabila satu set otot mengendur, satu set otot lain diujakan (contohnya flexor direncat, extensor diujakan, S16).
> - **Jadi**: ① kelewatan berlaku di persimpangan khas antara neuron → **synapse**; ② → **temporal summation** dan **spatial summation**; ③ → synapse bukan sahaja boleh mengujakan, malah boleh **merencat** (sepadan dengan IPSP yang ditemui kemudian).
> - Tetapi Sherrington menyangka penghantaran sinaps bersifat **elektrik**, "terlalu cepat untuk menjadi kimia" (nota S20). Kemudian Loewi membuktikan dia silap.

- **Temporal summation**: rangsangan lemah yang **berulang** dalam masa singkat terkumpul, jadi rangsangan yang terlalu lemah secara bersendirian pun boleh mencetuskan impuls saraf.
- **Spatial summation**: input dari **beberapa tempat** terkumpul dan mencetuskan impuls saraf.

### 11. EPSP dan IPSP `S13–18`

> [!question] Adakah PSP satu bahan atau satu fenomena?
> Ia **fenomena**: **perubahan voltan membran** sel postsynaptic (S14).

| | EPSP (excitatory postsynaptic potential) | IPSP (inhibitory postsynaptic potential) |
|---|---|---|
| Bagaimana terhasil | **Ion positif mengalir masuk** ke sel postsynaptic | **K⁺ mengalir keluar** atau **Cl⁻ mengalir masuk** |
| Perubahan potensi | Depolarization yang **graded** (berperingkat, boleh besar atau kecil) | Hyperpolarization sementara |
| Kesan | Menjadikan action potential **lebih mungkin** berlaku | "**Brek**" aktif yang menekan pengujaan |
| Tidak mencapai threshold | **Cepat pudar** | |

- Satu neuron boleh mempunyai **beribu-ribu synapse**, dan temporal serta spatial summation boleh berlaku serentak.
- Sama ada action potential dihasilkan bergantung pada **nisbah IPSP dan EPSP pada saat itu**.

> [!tip] Baldi yang bocor
> Bayangkan neuron postsynaptic sebagai **baldi yang bocor**: EPSP menuang air masuk, IPSP menceduk air keluar, dan hanya apabila air mencapai garisan (threshold) barulah ia melimpah, iaitu action potential dihasilkan.
> - Baldi bocor → EPSP yang tidak terkumpul **cepat pudar**.
> - Satu paip menuang berturut-turut dengan pantas, sempat bertindih sebelum air bocor keluar → **temporal summation**.
> - Beberapa paip menuang serentak → **spatial summation**.
> - Jadi "bilangan EPSP lebih banyak daripada IPSP" tidak semestinya melimpah: bergantung pada sama ada air dituang cukup cepat dan cukup banyak.

### 12. Loewi: penghantaran bersifat kimia `S20–22`

> [!example]- Kad kajian: Otto Loewi
> - **Soalan**: adakah penghantaran sinaps bersifat elektrik atau kimia?
> - **Kaedah** (slaid hanya ada gambar; yang berikut ialah tambahan pengetahuan am): saraf jantung katak dirangsang, dan degupan jantung menjadi perlahan; cecair di sekeliling jantung ini dipindahkan ke jantung kedua, dan degupan jantung kedua juga menjadi perlahan.
> - **Dapatan**: merangsang saraf **membebaskan sesuatu** yang boleh memperlahankan atau mempercepat degupan jantung. Yang dipindahkan ialah **bahan kimia**, bukan elektrik bebas.
> - **Jadi**: penghantaran sinaps bergantung pada bahan kimia, iaitu **neurotransmitter** (bahan kimia yang merentas synapse dan membolehkan neuron berkomunikasi).
> - Tetapi idea ini lambat diterima: pada 1940 kebanyakan orang masih menganggap sinaps kimia sebagai pengecualian, dan hanya pada **1950** penghantaran kimia diterima sebagai cara komunikasi utama sistem saraf.

### 13. Langkah penghantaran sinaps `S23–29`

1. **Sintesis**: neurotransmitter molekul kecil disintesis di axon terminal, molekul besar di cell body.
2. **Penyimpanan**: neurotransmitter disimpan dalam **synaptic vesicles** (kantung kecil) di terminal presynaptic.
3. **Pembebasan**: action potential tiba → **Ca²⁺ masuk** → vesikel membebaskan neurotransmitter ke dalam synaptic cleft; ini dipanggil **exocytosis**.
4. **Pengikatan**: neurotransmitter merentas cleft dan terikat pada **receptor sites** di neuron postsynaptic. Reseptor ialah protein di permukaan dendrite (atau permukaan sel otot dan kelenjar tertentu), bentuknya hanya sesuai untuk neurotransmitter tertentu, seperti **mangga dan kunci**.
5. **Pemisahan**: neurotransmitter meninggalkan reseptor, supaya rangsangan seterusnya boleh berlaku.
6. **Pembersihan**:
   - **Reuptake**: diambil semula oleh neuron presynaptic dan dimasukkan semula ke dalam vesikel
   - **Enzymatic degradation**: strukturnya diubah oleh enzim sehingga tidak lagi boleh bertindak pada reseptor. Contoh: **monoamine oxidase (MAO)** menguraikan serotonin, dopamine dan norepinephrine
   - **Diffusion**: meresap pergi
7. (Nota penceramah) Sel postsynaptic juga mungkin menghantar **negative feedback** untuk memperlahankan pembebasan neurotransmitter seterusnya.

> [!tip] Peperiksaan mungkin ada soalan melabel rajah
> S28–29 ialah latihan melabel rajah, dengan 8 label untuk diisi: neurotransmitters, synaptic vesicles, exocytosis, receptors, binding to receptor, reuptake, enzymatic degradation, diffusion.

### 14. Tujuh neurotransmitter `S30–32`

| Neurotransmitter | Mengujakan / merencat | Fungsi |
|---|---|---|
| **Acetylcholine (ACh)** | Mengujakan atau merencat | arousal, attention, memory; mengawal pengecutan otot |
| **Norepinephrine (NE)** | Kebanyakannya mengujakan | arousal, mood |
| **Dopamine (DA)** | Mengujakan atau merencat | kawalan pergerakan, rasa seronok |
| **Serotonin (5-HT)** | (tidak dinyatakan dalam slaid) | sleep, mood, anxiety, appetite |
| **GABA** | **Kebanyakannya merencat** | sleep; merencat pergerakan |
| **Glutamate** | **Kebanyakannya mengujakan** | learning, memory formation, perkembangan sistem saraf, synaptic plasticity |
| **Endorphins** | Neuromodulator yang merencat | melegakan kesakitan |

**Kesan sesuatu neurotransmitter bergantung pada jenis reseptor yang diikatnya** (S32):
- ACh membuatkan otot rangka mengecut, tetapi memperlahankan pengecutan otot jantung.
- ACh dalam hippocampus terlibat dalam ingatan.
- Dopamine yang dibebaskan **terlalu sedikit** di sesetengah kawasan otak → **Parkinson's disease**; **terlalu banyak** di kawasan lain → **schizophrenia**.

> [!tip] Cara mengingat: rangkaikan neurotransmitter, penyakit dan ubat dalam satu garisan
> - **Dopamine**: pergerakan + rasa seronok → terlalu sedikit = Parkinson's, terlalu banyak = schizophrenia → sebab itu ubat antipsikotik ialah dopamine **antagonist**
> - **GABA**: brek, tidur → ubat anti-kebimbangan benzodiazepine ialah GABA **agonist**
> - **Serotonin**: mood, sleep, appetite, anxiety → ubat antidepresan SSRI menyekat reuptake-nya
> - **ACh**: otot + ingatan → pada peringkat awal Alzheimer's, neuron ACh dalam hippocampus merosot (lihat [[06-Memory]])
> - **Endorphins**: melegakan kesakitan

> [!note]- Nota penceramah: bahan mentah neurotransmitter datang daripada makanan
> - Choline → ACh (susu, telur, kacang tanah)
> - Tryptophan → serotonin (kacang soya)
> - Phenylalanine → dopamine, norepinephrine, epinephrine (susu, telur, keju, kacang soya)

### 15. Bagaimana dadah dan ubat mempengaruhi sinaps `S33–35`

**Bertindak pada reseptor**:
- **Agonist**: **meniru atau menguatkan** kesan neurotransmitter pada reseptor. Contoh: ubat anti-kebimbangan **benzodiazepine** ialah GABA agonist.
- **Antagonist**: **menyekat atau melemahkan** tindak balas sel terhadap neurotransmitter. Contoh: **ubat antipsikotik** ialah dopamine antagonist.
- (Nota penceramah) Ubat atau mutasi gen yang mempengaruhi satu jenis reseptor mungkin mempengaruhi tingkah laku dengan cara tertentu.

**Mengubah jumlah neurotransmitter dalam sinaps** (tidak bertindak terus pada reseptor):
- **SSRIs** (selective serotonin reuptake inhibitors): **menyekat reuptake serotonin**, jadi serotonin kekal lebih lama dalam cleft dan boleh terikat pada reseptor berulang kali.
- **MAOIs** (monoamine oxidase inhibitors): **menyekat MAO**, jadi neurotransmitter tidak diuraikan.

- ⚠️ Slaid tidak menggunakan istilah competitive inhibitor: SSRI tidak menyentuh reseptor, ia hanya menyekat reuptake. Ubat antipsikotik **menyekat** reseptor dopamine, bukan menguatkannya.

### 16. Ionotropic lwn metabotropic `S36–41`

Neurotransmitter terikat pada reseptor → membuka saluran ion di bahagian postsynaptic → ion mengalir → menghasilkan depolarization atau hyperpolarization. Sama ada EPSP atau IPSP terhasil bergantung pada **jenis saluran ion yang terbuka**; kesannya juga bergantung pada sama ada reseptor itu ionotropic atau metabotropic.

| | Ionotropic | Metabotropic |
|---|---|---|
| Mekanisme | Neurotransmitter terikat pada reseptor dan **serta-merta membuka** saluran ion (transmitter-gated / ligand-gated) | Memulakan satu rangkaian **tindak balas metabolik** yang lebih perlahan |
| Kelajuan | **< 1 ms** | Kira-kira **30 ms** selepas neurotransmitter dibebaskan |
| Tempoh | Sangat singkat (separuh hayat kira-kira 5 ms) | Beberapa saat hingga minit |
| Sesuai untuk | Maklumat yang perlu dikemas kini secepat mungkin, contohnya **penglihatan** | Kesan yang lebih berpanjangan, contohnya **rasa, bau, perhatian** |
| Neurotransmitter biasa | glutamate, ACh (mengujakan); GABA, glycine (merencat; glycine kebanyakannya di saraf tunjang) | serotonin, dopamine dan banyak lagi |

> [!note]- Langkah metabotropic `S41`
> 1. Neurotransmitter terikat pada reseptor metabotropic, menyebabkan bahagian lain protein reseptor **membengkok**.
> 2. Pembengkokan itu melepaskan **G-protein** (molekul yang terikat pada GTP dan menyimpan tenaga).
> 3. G-protein meningkatkan kepekatan **second messenger**, contohnya **cyclic AMP**.
> 4. Second messenger membawa mesej ke banyak tempat di dalam sel: membuka dan menutup saluran ion, mengubah penghasilan protein, malah mengaktifkan kromosom.

### 17. Hormon dan negative feedback `S43–46`

**Hormone**: bahan kimia yang dirembes oleh kelenjar atau sel lain dan dibawa oleh **darah** ke organ lain untuk mengubah aktivitinya. Kebanyakannya dihasilkan oleh **endocrine glands**, dan boleh menyebabkan perubahan yang **berpanjangan** di **banyak bahagian** badan.

> [!note]- Jadual hormon `S45` (ingat yang ini dahulu: melatonin, leptin, insulin, cortisol, epinephrine, oxytocin)
> | Organ | Hormon | Fungsi (sebahagian) |
> |---|---|---|
> | Hypothalamus | Pelbagai releasing hormones | Menggalakkan atau merencat pembebasan hormon oleh pituitary |
> | Anterior pituitary | Thyroid-stimulating hormone (TSH) | Merangsang thyroid gland |
> | | Luteinizing hormone (LH) | Merangsang ovulasi |
> | | Follicle-stimulating hormone (FSH) | Menggalakkan kematangan ovum (wanita), penghasilan sperma (lelaki) |
> | | ACTH (adrenocorticotropic hormone) | Meningkatkan rembesan hormon steroid oleh adrenal gland |
> | | Prolactin | Meningkatkan penghasilan susu |
> | | Growth hormone | Menggalakkan pertumbuhan badan |
> | Posterior pituitary | Oxytocin | Pengecutan rahim, pengeluaran susu, keseronokan seksual |
> | | Vasopressin | Meningkatkan tekanan darah, mengurangkan air kencing |
> | Pineal | **Melatonin** | Rasa mengantuk |
> | Adrenal cortex | Steroid | Mengawal pengambilan garam |
> | | Aldosterone | Mengurangkan garam yang dikumuhkan dalam air kencing |
> | | **Cortisol** | Meningkatkan gula darah dan metabolisme |
> | Adrenal medulla | **Epinephrine**, norepinephrine | Bertindak seperti sympathetic nervous system |
> | Pancreas | **Insulin** | Membantu glukosa masuk ke dalam sel |
> | | Glucagon | Menukar lemak yang disimpan kepada gula darah |
> | Ovary | Estrogens, progesterone | Ciri seks wanita, kehamilan |
> | Testis | Testosterone | Ciri seks lelaki, bulu ari-ari |
> | Kidney | Renin | Mengawal tekanan darah, terlibat dalam hypovolemic thirst (dahaga akibat isi padu cecair badan tidak mencukupi) |
> | Fat cells | **Leptin** | Mengurangkan selera makan |

**Negative feedback**: sesuatu hasil kembali **mengurangkan penghasilannya sendiri**, supaya keadaan yang menyimpang terlalu jauh kembali normal. Slaid menggunakan thyroid sebagai contoh:

```mermaid
flowchart LR
    HY[Hypothalamus] -->|releasing hormone| AP[Anterior pituitary]
    AP -->|TSH| TH[Thyroid]
    TH -->|"T4, T3: meningkatkan metabolisme, menggalakkan pertumbuhan dan kematangan"| BODY[Seluruh badan]
    TH -.->|"apabila terlalu banyak: merencat"| HY
    TH -.->|"apabila terlalu banyak: merencat"| AP
```

> Slaid S46 ialah sebuah gambar rajah; rajah ini dilukis berdasarkan jadual S45 dan pengetahuan am.

- ⚠️ Pituitary bukan second messenger. Second messenger (contohnya cyclic AMP) menghantar isyarat **di dalam sel**, dan merupakan langkah dalam reseptor metabotropic (bahagian 16); pituitary pula membebaskan hormon seperti TSH untuk mengarahkan kelenjar lain.

---

## Kaitan dengan bab lain

- **[[06-Memory]]**: glutamate terlibat dalam learning, memory formation dan synaptic plasticity; ACh dalam hippocampus terlibat dalam ingatan, jadi kemerosotan neuron ACh pada peringkat awal Alzheimer's menjejaskan ingatan. LTP ialah keplastikan pada peringkat sinaps.
-  **[[11-Anatomy of the Nervous System]]**: CNS / PNS; arka refleks sensory → interneuron → motor; hypothalamus dan pituitary mengawal hormon; "dopamine terlalu sedikit → Parkinson's" dalam S32 berkait dengan cara substantia nigra terlibat dalam pergerakan.
-  **[[12-Sensation and Perception]]**: sensory neuron ialah titik permulaan deria; endorphins melegakan kesakitan, berkait dengan gate-control theory.
-  **[[05-Motivation and Emotion]]**: leptin mengurangkan selera makan, insulin, cortisol, epinephrine (bertindak seperti sympathetic), serta hypothalamus.

## Gunakan semasa belajar

- Untuk mengingat proses seperti saluran ion, menghafal istilah (Na⁺, K⁺, depolarization) sahaja tidak cukup; anda perlu dapat menceritakan urutan sebab-akibat: apa yang terbuka dahulu, kenapa ia terbuka, bila ia tertutup. Menghafal istilah sahaja ialah shallow processing; menjadikannya satu cerita sebab-akibat (empangan dan pintu air) barulah elaborative rehearsal (lihat [[06-Memory]]).
- Merangkaikan "neurotransmitter → fungsi / penyakit → ubat" dalam satu garisan lebih mudah daripada menghafal tiga jadual berasingan.

## Soalan lanjutan

> [!question]- Apa itu axon hillock? Apa kaitannya dengan threshold?
> Axon hillock ialah bahagian kecil tempat cell body bersambung dengan axon; ia **tempat keputusan sama ada mahu mencetuskan isyarat dibuat**. Semua EPSP dan IPSP bergerak dari dendrites ke cell body dan dijumlahkan di axon hillock; jika nilai bersih pada saat itu mencapai threshold, action potential dicetuskan di sini dan bergerak di sepanjang axon; jika tidak, tiada apa yang berlaku (all-or-none). Dalam peperiksaan boleh tulis: Summation of EPSPs and IPSPs takes place at the axon hillock; if the net potential there reaches threshold, an action potential is fired.

> [!question]- Bagaimana EPSP dan IPSP menentukan sama ada neuron seterusnya mencetuskan isyarat?
> Bayangkan neuron seterusnya sebagai papan markah yang bermula pada −70 mV dan mencetuskan isyarat apabila mencapai threshold:
> - Setiap EPSP menambah sedikit markah (ion positif masuk, depolarization), membawanya **lebih dekat** kepada threshold.
> - Setiap IPSP menolak sedikit markah (K⁺ keluar atau Cl⁻ masuk, hyperpolarization), membawanya **lebih jauh** dari threshold.
> - Markah ini kecil dan cepat pudar, jadi satu EPSP sahaja tidak cukup.
> - Summation menjumlahkan markah **pada saat yang sama**: temporal = synapse yang sama menghantar berturut-turut dengan pantas; spatial = banyak synapse menghantar serentak.
> - Jadi jika 12 EPSP tersebar dalam masa 2 saat, setiap satu pudar sebelum yang seterusnya tiba, tidak dapat dijumlahkan, dan neuron itu mungkin tidak mencetuskan isyarat.

> [!question]- Kenapa myelin mempercepat dan juga menjimatkan tenaga?
> Na⁺ tidak boleh masuk di tempat yang ada myelin; ia hanya boleh masuk di nodes of Ranvier, jadi action potential melompat di antara nodes (saltatory conduction), sebab itu ia cepat. Dan kerana ion hanya keluar masuk di nodes, sodium-potassium pump mempunyai lebih sedikit ion untuk dipam semula selepas itu, jadi ia menjimatkan tenaga.

> [!question]- Berapa banyak sejarah kajian synapse yang perlu diingat?
> Dua orang sudah cukup: **Sherrington** mengkaji refleks anjing, menyimpulkan kewujudan synapse, dan mencadangkan temporal serta spatial summation, tetapi dia menyangka penghantaran bersifat **elektrik**; **Loewi** menggunakan jantung katak untuk membuktikan penghantaran bersifat **kimia**.

## Istilah

- **Neuron** :: sel dalam sistem saraf yang menerima dan menghantar maklumat
- **Dendrites** :: cabang yang menerima maklumat daripada neuron lain
- **Soma** :: cell body; memastikan sel terus berfungsi
- **Axon** :: gentian panjang yang membawa maklumat keluar dari soma
- **Axon terminal** :: hujung axon, tempat synaptic vesicles membebaskan neurotransmitter
- **Myelin** :: lapisan lemak yang membalut axon dan mempercepat konduksi
- **Saltatory conduction** :: action potential melompat di antara nodes of Ranvier, lebih cepat dan lebih jimat tenaga
- **Glial cells** :: sel yang menyokong neuron: astrocytes, microglia, oligodendrocytes, Schwann cells, radial glia
- **Afferent neuron** :: sensory neuron: membawa maklumat dari deria masuk ke CNS
- **Efferent neuron** :: motor neuron: membawa arahan dari CNS ke otot
- **Resting potential** :: semasa rehat, bahagian dalam membran lebih negatif daripada bahagian luar, kira-kira −70 mV
- **Sodium-potassium pump** :: menggunakan ATP untuk mengepam 3 Na⁺ keluar dan 2 K⁺ masuk
- **Threshold** :: hanya apabila potensi membran mencapai nilai ini barulah saluran Na⁺ voltage-gated terbuka
- **Action potential** :: isyarat elektrik all-or-none selepas mencapai threshold
- **Depolarization** :: Na⁺ mengalir masuk dan potensi membran naik ke kira-kira +40 mV
- **Repolarization** :: pada puncak, saluran Na⁺ tertutup dan K⁺ mengalir keluar, jadi potensi turun semula
- **Hyperpolarization** :: K⁺ terus mengalir keluar dan potensi turun di bawah −70 mV
- **All-or-none** :: sama ada dicetuskan sepenuhnya, atau langsung tidak dicetuskan
- **Refractory period** :: tempoh selepas action potential ketika neuron langsung tidak boleh (absolute) atau lebih sukar (relative) dicetuskan semula
- **Synapse** :: tempat maklumat dihantar antara dua neuron
- **Synaptic vesicles** :: kantung kecil dalam axon terminal yang mengandungi neurotransmitter
- **Exocytosis** :: vesikel bercantum dengan membran dan membebaskan neurotransmitter ke dalam synaptic cleft
- **Receptor sites** :: tempat pada neuron postsynaptic yang mengikat neurotransmitter
- **EPSP** :: graded potential yang mendepolarisasikan neuron postsynaptic, menjadikannya lebih mudah dicetuskan
- **IPSP** :: graded potential yang menghiperpolarisasikan neuron postsynaptic, menjadikannya lebih sukar dicetuskan
- **Temporal summation** :: penjumlahan input berulang daripada synapse yang sama dalam masa singkat
- **Spatial summation** :: penjumlahan input daripada banyak synapse pada masa yang sama
- **Axon hillock** :: permulaan axon, tempat PSP dijumlahkan dan keputusan mencetuskan isyarat dibuat
- **Reuptake** :: neurotransmitter diambil semula ke dalam axon terminal
- **Agonist** :: bahan yang meniru atau menguatkan kesan neurotransmitter
- **Antagonist** :: bahan yang menyekat atau melemahkan kesan neurotransmitter
- **GABA** :: neurotransmitter perencat yang utama
- **Glutamate** :: neurotransmitter pengujaan yang utama, terlibat dalam pembelajaran dan ingatan
- **Ionotropic receptor** :: membuka saluran ion secara langsung; cepat dan singkat
- **Metabotropic receptor** :: bertindak melalui G-protein dan second messenger; perlahan dan berpanjangan
- **Hormone** :: isyarat kimia yang dibebaskan oleh kelenjar dan dibawa dalam darah
- **Negative feedback** :: apabila peningkatan sesuatu hormon dikesan, sistem mengurangkan rembesannya

---

## Uji diri

> Cuba jawab sendiri dahulu, kemudian buka untuk melihat jawapan.

**Q1.** Semasa action potential, K⁺ mengalir keluar dari sel; potensi mula-mula turun semula, kemudian turun di bawah −70 mV. Dua fasa ini masing-masing dipanggil:
A. Depolarization, hyperpolarization　B. Repolarization, hyperpolarization　C. Depolarization, repolarization　D. Hyperpolarization, resting potential

> [!success]- Jawapan
> **B**. Depolarization hanya merujuk kepada fasa Na⁺ menerpa masuk dan potensi meningkat.

**Q2.** Sebab langsung saluran Na⁺ voltage-gated terbuka ialah:
A. Pump mengepam Na⁺ keluar dari sel　B. Kepekatan Na⁺ di luar sel terlalu tinggi　C. Rangsangan menyebabkan potensi membran mencapai threshold　D. Saluran K⁺ tertutup

> [!success]- Jawapan
> **C**. A dan B ialah punca beza kepekatan; ia hanya menentukan ke arah mana Na⁺ mengalir, bukan bila saluran terbuka.

**Q3.** Synaptic vesicles yang mengandungi neurotransmitter terletak di:
A. Dendrite　B. Soma　C. Axon hillock　D. Axon terminal

> [!success]- Jawapan
> **D**. Dendrite ialah hujung yang menerima.

**Q4.** Jari tersentuh kuali panas. Apa yang membawa maklumat "panas" dari jari ke saraf tunjang?
A. Motor neuron (efferent)　B. Sensory neuron (afferent)　C. Interneuron　D. Schwann cell

> [!success]- Jawapan
> **B**. SAME: Sensory Afferent. Kemudian interneuron dalam saraf tunjang menyampaikannya kepada motor neuron, dan motor neuron menarik tangan kembali.

**Q5.** Pernyataan manakah tentang EPSP yang betul?
A. Sama seperti action potential, ia all-or-none　B. Ia depolarization yang graded, dan cepat pudar jika tidak mencapai threshold　C. Ia disebabkan oleh K⁺ mengalir keluar　D. Asalkan bilangan EPSP lebih banyak daripada IPSP, action potential pasti dihasilkan

> [!success]- Jawapan
> **B**. C menerangkan IPSP. D ialah kesilapan biasa: yang penting ialah sama ada **jumlah yang terkumpul pada saat itu** mencapai threshold; EPSP cepat pudar, jadi masa juga penting.

**Q6.** Bagaimana benzodiazepine (ubat anti-kebimbangan) dan SSRI (ubat antidepresan) masing-masing berfungsi?
A. Kedua-duanya agonist　B. GABA agonist; menyekat reuptake serotonin　C. GABA antagonist; menyekat monoamine oxidase　D. Dopamine antagonist; menyekat reuptake serotonin

> [!success]- Jawapan
> **B**. SSRI tidak bertindak terus pada reseptor; sebaliknya ia menambah serotonin dalam celah sinaps dan membuatkannya kekal lebih lama.

**Q7.** Dopamine yang dibebaskan terlalu sedikit di kawasan otak tertentu paling mungkin menyebabkan:
A. Schizophrenia　B. Parkinson's disease　C. Insomnia　D. Kesakitan bertambah

> [!success]- Jawapan
> **B**. Dopamine terlalu banyak di kawasan otak lain pula berkait dengan schizophrenia, sebab itu ubat antipsikotik ialah dopamine antagonist.

**Q8.** Kenapa saraf PNS yang rosak lebih mungkin pulih berbanding CNS?
A. Myelin dalam PNS dibentuk oleh Schwann cells, yang boleh bersambung semula dan pulih　B. Microglia hanya wujud dalam PNS　C. Radial glia menjadi neuron baharu dalam PNS　D. Astrocytes mengembangkan salur darah dalam PNS

> [!success]- Jawapan
> **A**. Myelin dalam CNS dibentuk oleh oligodendrocytes, dan kerosakan di situ lebih mungkin kekal.

**Latihan soalan jawapan pendek**: bermula dari saat action potential neuron A tiba di axon terminal, terangkan bagaimana isyarat dihantar kepada neuron B, dan sama ada neuron B akan menghasilkan action potential. Gunakan Ca²⁺, exocytosis, receptor sites, EPSP/IPSP, summation, threshold dan reuptake.

> [!success]- Isi penting jawapan contoh
> Action potential tiba di axon terminal, menyebabkan **Ca²⁺** masuk, lalu mendorong synaptic vesicles membebaskan neurotransmitter ke dalam synaptic cleft melalui **exocytosis**. Neurotransmitter merentas cleft dan terikat pada **receptor sites** yang sepadan bentuknya pada neuron B, membuka saluran ion: ion positif yang mengalir masuk menghasilkan **EPSP** (graded depolarization), manakala K⁺ yang mengalir keluar atau Cl⁻ yang mengalir masuk menghasilkan **IPSP** (hyperpolarization). Neuron B menerima beribu-ribu input serentak, yang terkumpul melalui temporal dan spatial **summation**; hanya jika EPSP mengatasi IPSP pada saat itu dan jumlahnya mencapai **threshold**, barulah action potential all-or-none dihasilkan di axon hillock; jika tidak, EPSP cepat pudar. Selepas itu, neurotransmitter meninggalkan reseptor dan dibersihkan melalui **reuptake**, enzymatic degradation atau diffusion, supaya penghantaran seterusnya boleh berlaku.
