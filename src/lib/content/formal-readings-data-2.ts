/**
 * OER-03 reading texts, second half (official letter, news, notice, vacancy). See
 * formal-readings.ts for the contract and formal-readings-data.ts for the first half.
 */
import type { FormalReading } from './formal-readings.js';
import { irabSources as s } from './formal-readings-sources.js';

const readings: FormalReading[] = [
	{
		id: 'surat-permohonan-janji',
		kind: 'surat',
		level: 2,
		title: 'Surat resmi singkat: meminta janji temu',
		titleAr: 'رِسَالَةٌ رَسْمِيَّةٌ لِطَلَبِ مَوْعِدٍ',
		aim: 'Mengenali kerangka surat resmi: sapaan, tujuan, lampiran dan penutup baku.',
		lines: [
			{
				arabic: 'السَّيِّدُ الْمُدِيرُ الْمُحْتَرَمُ،',
				translation: 'Yang terhormat Bapak Direktur,'
			},
			{
				arabic: 'تَحِيَّةً طَيِّبَةً وَبَعْدُ،',
				translation: 'Salam sejahtera, dan selanjutnya,'
			},
			{
				arabic: 'أَكْتُبُ إِلَيْكُمْ لِأَطْلُبَ مَوْعِدًا لِلِقَائِكُمْ فِي الْأُسْبُوعِ الْقَادِمِ.',
				translation:
					'Saya menulis kepada Bapak untuk meminta janji temu dengan Bapak pada pekan depan.'
			},
			{
				arabic: 'وَأُرْفِقُ بِهَذِهِ الرِّسَالَةِ نُسْخَةً مِنَ الْوَثِيقَةِ الْمَطْلُوبَةِ.',
				translation: 'Saya lampirkan pada surat ini salinan dokumen yang diminta.'
			},
			{
				arabic: 'وَأَشْكُرُكُمْ عَلَى حُسْنِ تَعَاوُنِكُمْ.',
				translation: 'Saya mengucapkan terima kasih atas kerja sama baik Bapak.'
			},
			{
				arabic: 'وَتَفَضَّلُوا بِقَبُولِ فَائِقِ الِاحْتِرَامِ.',
				translation: 'Dan berkenanlah menerima hormat saya yang setinggi-tingginya.'
			}
		],
		glosses: [
			{
				form: 'السَّيِّدُ',
				lemma: 'سَيِّد',
				meaning: 'tuan, bapak (sapaan hormat)',
				link: { kind: 'kosakata', id: 'msa-sayyid' }
			},
			{
				form: 'الْمُدِيرُ',
				lemma: 'مُدِير',
				meaning: 'direktur, pimpinan',
				link: { kind: 'akar', slug: 'dwr' }
			},
			{
				form: 'الْمُحْتَرَمُ',
				lemma: 'مُحْتَرَم',
				meaning: 'yang terhormat',
				link: { kind: 'lemma', id: 'muhtaram' }
			},
			{
				form: 'تَحِيَّةً',
				lemma: 'تَحِيَّة',
				meaning: 'salam',
				link: { kind: 'lemma', id: 'tahiyya' }
			},
			{
				form: 'طَيِّبَةً',
				lemma: 'طَيِّب',
				meaning: 'baik',
				link: { kind: 'lemma', id: 'tayyib' }
			},
			{
				form: 'أَكْتُبُ',
				lemma: 'كَتَبَ',
				meaning: 'saya menulis',
				link: { kind: 'akar', slug: 'ktb' }
			},
			{
				form: 'لِأَطْلُبَ',
				lemma: 'طَلَبَ',
				meaning: 'untuk meminta',
				link: { kind: 'akar', slug: 'tlb' }
			},
			{
				form: 'مَوْعِدًا',
				lemma: 'مَوْعِد',
				meaning: 'janji temu, waktu yang ditetapkan',
				link: { kind: 'kosakata', id: 'msa-mawid' }
			},
			{
				form: 'لِلِقَائِكُمْ',
				lemma: 'لِقَاء',
				meaning: 'untuk bertemu dengan Bapak',
				link: { kind: 'lemma', id: 'liqa' }
			},
			{
				form: 'الْقَادِمِ',
				lemma: 'قَادِم',
				meaning: 'yang akan datang',
				link: { kind: 'akar', slug: 'qdm' }
			},
			{
				form: 'أُرْفِقُ',
				lemma: 'أَرْفَقَ',
				meaning: 'saya lampirkan',
				link: { kind: 'lemma', id: 'arfaqa' }
			},
			{
				form: 'نُسْخَةً',
				lemma: 'نُسْخَة',
				meaning: 'salinan',
				link: { kind: 'lemma', id: 'nuskha' }
			},
			{
				form: 'الْوَثِيقَةِ',
				lemma: 'وَثِيقَة',
				meaning: 'dokumen',
				link: { kind: 'kosakata', id: 'msa-wathiqah' }
			},
			{
				form: 'الْمَطْلُوبَةِ',
				lemma: 'مَطْلُوب',
				meaning: 'yang diminta',
				link: { kind: 'akar', slug: 'tlb' }
			},
			{
				form: 'أَشْكُرُكُمْ',
				lemma: 'شَكَرَ',
				meaning: 'saya berterima kasih kepada Bapak',
				link: { kind: 'akar', slug: 'shkr' }
			},
			{
				form: 'حُسْنِ',
				lemma: 'حُسْن',
				meaning: 'kebaikan',
				link: { kind: 'akar', slug: 'hsn' }
			},
			{
				form: 'تَعَاوُنِكُمْ',
				lemma: 'تَعَاوُن',
				meaning: 'kerja sama Bapak',
				link: { kind: 'lemma', id: 'taawun' }
			},
			{
				form: 'تَفَضَّلُوا',
				lemma: 'تَفَضَّلَ',
				meaning: 'berkenanlah (ungkapan sopan)',
				link: { kind: 'lemma', id: 'tafaddala' }
			},
			{
				form: 'قَبُولِ',
				lemma: 'قَبُول',
				meaning: 'penerimaan',
				link: { kind: 'lemma', id: 'qabul' }
			},
			{
				form: 'فَائِقِ',
				lemma: 'فَائِق',
				meaning: 'yang melebihi, tertinggi',
				link: { kind: 'lemma', id: 'faiq' }
			},
			{
				form: 'الِاحْتِرَامِ',
				lemma: 'اِحْتِرَام',
				meaning: 'penghormatan',
				link: { kind: 'lemma', id: 'ihtiram' }
			}
		],
		questions: [
			{
				id: 'q1',
				skill: 'gagasan',
				prompt: 'Apa tujuan surat ini?',
				choices: [
					'Mengajukan keluhan kepada direktur',
					'Meminta janji temu dengan direktur',
					'Mengundang direktur ke sebuah acara'
				],
				correct: 1,
				reason:
					'Kalimat pertama isi surat: لِأَطْلُبَ مَوْعِدًا لِلِقَائِكُمْ, “untuk meminta janji temu dengan Bapak”.'
			},
			{
				id: 'q2',
				skill: 'rincian',
				prompt: 'Apa yang dilampirkan pada surat?',
				choices: ['Salinan dokumen yang diminta', 'Foto penulis surat', 'Daftar harga'],
				correct: 0,
				reason: 'نُسْخَةً مِنَ الْوَثِيقَةِ الْمَطْلُوبَةِ berarti salinan dokumen yang diminta.'
			},
			{
				id: 'q3',
				skill: 'istilah',
				prompt: 'Apa fungsi وَتَفَضَّلُوا بِقَبُولِ فَائِقِ الِاحْتِرَامِ di akhir surat?',
				choices: [
					'Perintah tegas kepada penerima surat',
					'Salam penutup yang sopan dan baku',
					'Permohonan tambahan di luar tujuan surat'
				],
				correct: 1,
				reason:
					'تَفَضَّلُوا berbentuk fi‘il amr, tetapi di sini berfungsi sebagai permohonan sopan (“berkenanlah”), bukan perintah tegas. Seluruh kalimat adalah rumus penutup surat resmi.'
			},
			{
				id: 'q4',
				skill: 'rincian',
				prompt: 'Kapan pertemuan diminta?',
				choices: ['Bulan depan', 'Hari ini', 'Pekan depan'],
				correct: 2,
				reason: 'فِي الْأُسْبُوعِ الْقَادِمِ berarti pada pekan depan.'
			}
		],
		irab: [
			{
				id: 'n1',
				lineIndex: 0,
				phrase: 'السَّيِّدُ الْمُدِيرُ الْمُحْتَرَمُ',
				note: 'Ketiga kata berakhir ḍammah dan ma‘rifah. الْمُحْتَرَمُ adalah na‘at yang mengikuti yang diterangkannya dalam rafa‘ dan ta‘rīf.',
				sources: [s.naat],
				caveat:
					'Kedudukan sapaan pembuka surat dan kedudukan الْمُدِيرُ tidak dianalisis di sini; bab sumber tidak membahas sapaan surat.'
			},
			{
				id: 'n2',
				lineIndex: 1,
				phrase: 'تَحِيَّةً طَيِّبَةً',
				note: 'تَحِيَّةً manṣūb (fatḥah dan tanwin) dan طَيِّبَةً adalah na‘at-nya yang juga manṣūb. Sumber menggolongkan maṣdar yang manṣūb sebagai maf‘ūl muṭlaq.',
				sources: [s.masdar, s.naat],
				caveat:
					'Anggapan bahwa ada fi‘il yang dihilangkan (seperti أُحَيِّيكُمْ) adalah tafsir lazim yang diterapkan penulis; bab sumber tidak membahas rumus surat.'
			},
			{
				id: 'n3',
				lineIndex: 2,
				phrase: 'لِأَطْلُبَ مَوْعِدًا',
				note: 'لِ di sini adalah lām kay, salah satu nāṣib. Karena itu أَطْلُبَ berakhir fatḥah (manṣūb), bukan ḍammah. مَوْعِدًا adalah maf‘ūl bih yang manṣūb.',
				sources: [s.af_al, s.mafulBih]
			},
			{
				id: 'n4',
				lineIndex: 2,
				phrase: 'لِلِقَائِكُمْ',
				note: 'لِ adalah ḥarf jarr, sehingga لِقَائِ majrūr (kasrah). Kata itu juga muḍāf, dan كُمْ adalah muḍāf ilaih yang berkedudukan jarr.',
				sources: [s.makhfudat]
			},
			{
				id: 'n5',
				lineIndex: 4,
				phrase: 'عَلَى حُسْنِ تَعَاوُنِكُمْ',
				note: 'عَلَى adalah ḥarf jarr, حُسْنِ majrūr dan muḍāf, تَعَاوُنِ adalah muḍāf ilaih yang juga muḍāf, dan كُمْ adalah muḍāf ilaih terakhir. Dua iḍāfah bersambung (tiga unsur).',
				sources: [s.makhfudat]
			}
		],
		criticalNote:
			'Pembuka dan penutup surat adalah rumus baku yang diterjemahkan sebagai satu kesatuan. تَفَضَّلُوا di penutup berbentuk perintah tetapi berfungsi sebagai ungkapan sopan; terjemahan kata demi kata menyesatkan. Surat ditujukan kepada satu orang, tetapi كُمْ dan تَفَضَّلُوا berbentuk jamak sebagai tanda hormat.',
		status: 'draft'
	},
	{
		id: 'berita-penutupan-jalan',
		kind: 'berita',
		level: 3,
		title: 'Berita pendek: penutupan jalan utama',
		titleAr: 'إِغْلَاقُ الشَّارِعِ الرَّئِيسِيِّ لِلصِّيَانَةِ',
		aim: 'Membaca berita pendek: peristiwa, lama, dampak, dan perkiraan yang belum pasti.',
		lines: [
			{
				arabic: 'أَعْلَنَتِ الْبَلَدِيَّةُ أَمْسِ إِغْلَاقَ الشَّارِعِ الرَّئِيسِيِّ فِي وَسَطِ الْمَدِينَةِ.',
				translation: 'Pemerintah kota kemarin mengumumkan penutupan jalan utama di pusat kota.'
			},
			{
				arabic: 'وَسَيَسْتَمِرُّ الْإِغْلَاقُ ثَلَاثَةَ أَيَّامٍ بِسَبَبِ أَعْمَالِ الصِّيَانَةِ.',
				translation: 'Penutupan akan berlangsung tiga hari karena pekerjaan perawatan.'
			},
			{
				arabic: 'وَسَتَسْلُكُ الْحَافِلَاتُ طُرُقًا أُخْرَى.',
				translation: 'Bus akan melewati jalan-jalan lain.'
			},
			{
				arabic: 'وَنَصَحَتِ الْبَلَدِيَّةُ السَّائِقِينَ بِاسْتِخْدَامِ الطَّرِيقِ الْغَرْبِيِّ.',
				translation: 'Pemerintah kota menyarankan para pengemudi memakai jalan sebelah barat.'
			},
			{
				arabic: 'وَمِنَ الْمُتَوَقَّعِ أَنْ تَنْتَهِيَ الْأَعْمَالُ يَوْمَ الْجُمُعَةِ.',
				translation: 'Diperkirakan pekerjaan selesai pada hari Jumat.'
			}
		],
		glosses: [
			{
				form: 'أَعْلَنَتِ',
				lemma: 'أَعْلَنَ',
				meaning: 'mengumumkan',
				link: { kind: 'akar', slug: 'aln' }
			},
			{
				form: 'الْبَلَدِيَّةُ',
				lemma: 'بَلَدِيَّة',
				meaning: 'pemerintah kota (munisipal)',
				link: { kind: 'kosakata', id: 'msa-baladiyyah' }
			},
			{ form: 'أَمْسِ', lemma: 'أَمْسِ', meaning: 'kemarin', link: { kind: 'lemma', id: 'ams' } },
			{
				form: 'إِغْلَاقَ',
				lemma: 'إِغْلَاق',
				meaning: 'penutupan',
				link: { kind: 'lemma', id: 'ighlaq' }
			},
			{
				form: 'الشَّارِعِ',
				lemma: 'شَارِع',
				meaning: 'jalan raya',
				link: { kind: 'kosakata', id: 'msa-shari' }
			},
			{
				form: 'الرَّئِيسِيِّ',
				lemma: 'رَئِيسِيّ',
				meaning: 'utama',
				link: { kind: 'lemma', id: 'raisi' }
			},
			{ form: 'وَسَطِ', lemma: 'وَسَط', meaning: 'tengah, pusat', link: { kind: 'lemma', id: 'wasat' } },
			{
				form: 'الْمَدِينَةِ',
				lemma: 'مَدِينَة',
				meaning: 'kota',
				link: { kind: 'kosakata', id: 'msa-madinah' }
			},
			{
				form: 'سَيَسْتَمِرُّ',
				lemma: 'اِسْتَمَرَّ',
				meaning: 'akan berlangsung, akan berlanjut',
				link: { kind: 'lemma', id: 'istamarra' }
			},
			{
				form: 'ثَلَاثَةَ',
				lemma: 'ثَلَاثَة',
				meaning: 'tiga',
				link: { kind: 'lemma', id: 'thalatha' }
			},
			{
				form: 'أَيَّامٍ',
				lemma: 'يَوْم',
				meaning: 'hari (jamak)',
				link: { kind: 'kosakata', id: 'msa-yawm' }
			},
			{
				form: 'بِسَبَبِ',
				lemma: 'سَبَب',
				meaning: 'karena, disebabkan',
				link: { kind: 'akar', slug: 'sbb' }
			},
			{
				form: 'أَعْمَالِ',
				lemma: 'عَمَل',
				meaning: 'pekerjaan (jamak)',
				link: { kind: 'akar', slug: 'aml' }
			},
			{
				form: 'الصِّيَانَةِ',
				lemma: 'صِيَانَة',
				meaning: 'perawatan, pemeliharaan',
				link: { kind: 'lemma', id: 'siyana' }
			},
			{
				form: 'الْحَافِلَاتُ',
				lemma: 'حَافِلَة',
				meaning: 'bus (jamak)',
				link: { kind: 'kosakata', id: 'msa-hafilah' }
			},
			{
				form: 'سَتَسْلُكُ',
				lemma: 'سَلَكَ',
				meaning: 'akan menempuh, akan melewati (jalan)',
				link: { kind: 'lemma', id: 'salaka' }
			},
			{
				form: 'طُرُقًا',
				lemma: 'طَرِيق',
				meaning: 'jalan-jalan (jamak)',
				link: { kind: 'kosakata', id: 'msa-tariq' }
			},
			{
				form: 'أُخْرَى',
				lemma: 'أُخْرَى',
				meaning: 'lain (feminin)',
				link: { kind: 'akar', slug: 'akhr' }
			},
			{
				form: 'نَصَحَتِ',
				lemma: 'نَصَحَ',
				meaning: 'menyarankan, menasihati',
				link: { kind: 'lemma', id: 'nasaha' }
			},
			{
				form: 'السَّائِقِينَ',
				lemma: 'سَائِق',
				meaning: 'para pengemudi',
				link: { kind: 'kosakata', id: 'msa-saiq' }
			},
			{
				form: 'بِاسْتِخْدَامِ',
				lemma: 'اِسْتِخْدَام',
				meaning: 'dengan memakai',
				link: { kind: 'akar', slug: 'khdm' }
			},
			{
				form: 'الْغَرْبِيِّ',
				lemma: 'غَرْبِيّ',
				meaning: 'sebelah barat',
				link: { kind: 'lemma', id: 'gharbi' }
			},
			{
				form: 'الْمُتَوَقَّعِ',
				lemma: 'تَوَقَّعَ',
				meaning: 'yang diperkirakan',
				link: { kind: 'lemma', id: 'tawaqqa' },
				note: 'Isim maf‘ūl dari تَوَقَّعَ “memperkirakan”; مِنَ الْمُتَوَقَّعِ berarti “diperkirakan”.'
			},
			{
				form: 'تَنْتَهِيَ',
				lemma: 'اِنْتَهَى',
				meaning: 'selesai, berakhir',
				link: { kind: 'lemma', id: 'intaha' }
			},
			{
				form: 'الْجُمُعَةِ',
				lemma: 'الْجُمُعَة',
				meaning: 'hari Jumat',
				link: { kind: 'lemma', id: 'jumua' }
			}
		],
		questions: [
			{
				id: 'q1',
				skill: 'gagasan',
				prompt: 'Apa peristiwa utama dalam berita ini?',
				choices: [
					'Sebuah jalan baru diresmikan',
					'Jalan utama di pusat kota ditutup beberapa hari',
					'Bus mogok di pusat kota'
				],
				correct: 1,
				reason:
					'Judul (إِغْلَاقُ الشَّارِعِ الرَّئِيسِيِّ) dan kalimat pertama sama-sama menyebut penutupan jalan utama.'
			},
			{
				id: 'q2',
				skill: 'rincian',
				prompt: 'Berapa lama jalan ditutup?',
				choices: ['Sepekan', 'Dua hari', 'Tiga hari'],
				correct: 2,
				reason: 'ثَلَاثَةَ أَيَّامٍ berarti tiga hari.'
			},
			{
				id: 'q3',
				skill: 'rincian',
				prompt: 'Apa yang dilakukan bus selama penutupan?',
				choices: ['Berhenti beroperasi', 'Melewati jalan lain', 'Memakai jalan yang sama'],
				correct: 1,
				reason: 'سَتَسْلُكُ الْحَافِلَاتُ طُرُقًا أُخْرَى: bus menempuh jalan-jalan lain.'
			},
			{
				id: 'q4',
				skill: 'batas-teks',
				prompt: 'Apa yang dinyatakan teks tentang selesainya pekerjaan?',
				choices: [
					'Pasti selesai pada hari Jumat',
					'Diperkirakan selesai pada hari Jumat, belum pasti',
					'Selesai pada hari Kamis'
				],
				correct: 1,
				reason: 'مِنَ الْمُتَوَقَّعِ menandai perkiraan. Berita tidak menjamin tanggal selesai.'
			},
			{
				id: 'q5',
				skill: 'istilah',
				prompt: 'Siapa yang dimaksud الْبَلَدِيَّةُ?',
				choices: ['Pemerintah kota (munisipal)', 'Perusahaan bus swasta', 'Kepolisian lalu lintas'],
				correct: 0,
				reason:
					'الْبَلَدِيَّة adalah pemerintah munisipal. Teks tidak menyebut kepolisian atau perusahaan bus.'
			}
		],
		irab: [
			{
				id: 'n1',
				lineIndex: 0,
				phrase: 'أَعْلَنَتِ الْبَلَدِيَّةُ أَمْسِ إِغْلَاقَ الشَّارِعِ الرَّئِيسِيِّ',
				note: 'أَعْلَنَ adalah fi‘il māḍī yang mabnī pada fatḥah (pada huruf nūn); sumber menyatakan fi‘il māḍī selalu berakhir fatḥah. تْ adalah tā’ ta’nīth yang aslinya sukun; ia diberi kasrah karena bertemu lām bersukun pada الْ sesudahnya (hamzah waṣl tidak dilafalkan ketika bersambung). الْبَلَدِيَّةُ adalah fā‘il yang marfū‘. إِغْلَاقَ adalah maf‘ūl bih yang manṣūb dan muḍāf; الشَّارِعِ adalah muḍāf ilaih yang majrūr, dan الرَّئِيسِيِّ adalah na‘at-nya yang majrūr.',
				sources: [s.fail, s.mafulBih, s.naat, s.af_al],
				caveat:
					'Uraian tā’ ta’nīth dan kasrah penghubung adalah keterangan penulis; bab sumber hanya menyatakan fi‘il māḍī berakhir fatḥah.'
			},
			{
				id: 'n2',
				lineIndex: 1,
				phrase: 'ثَلَاثَةَ أَيَّامٍ',
				note: 'ثَلَاثَةَ menempati kedudukan keterangan waktu sehingga manṣūb, dan ia muḍāf. Ia bertā’ marbūṭah karena yang dihitung (يَوْم) maskulin: bilangan tiga sampai sembilan berlawanan jenis dengan yang dihitung. أَيَّامٍ adalah muḍāf ilaih yang majrūr.',
				sources: [s.zharf, s.qatrAdad],
				caveat:
					'Hanya aturan lawan jenis yang dikutip dari bab al-‘adad. Bahwa yang dihitung berupa jamak yang majrūr, dan bahwa bilangan yang di-iḍāfah-kan kepada isim waktu menggantikan ẓarf zamān, adalah penerapan penulis; bab ẓarf pada sumber hanya mencantumkan kata waktu.'
			},
			{
				id: 'n3',
				lineIndex: 2,
				phrase: 'سَتَسْلُكُ الْحَافِلَاتُ طُرُقًا أُخْرَى',
				note: 'الْحَافِلَاتُ adalah fā‘il yang marfū‘ dan طُرُقًا adalah maf‘ūl bih yang manṣūb (fatḥah dan tanwin). أُخْرَى adalah na‘at bagi طُرُقًا dan juga manṣūb; ia isim maqṣūr, sehingga fatḥah-nya tidak tampak. Ia juga tidak bertanwin karena mamnū‘ min aṣ-ṣarf (berakhir alif ta’nīth maqṣūrah).',
				sources: [s.fail, s.mafulBih, s.naat, s.qatrTaqdir, s.qatrMamnu],
				caveat:
					'Sebab mamnū‘ min aṣ-ṣarf (alif ta’nīth maqṣūrah) adalah keterangan penulis; bagian sumber yang dirujuk hanya menyatakan hukum isim yang tidak bertanwin.'
			},
			{
				id: 'n4',
				lineIndex: 3,
				phrase: 'بِاسْتِخْدَامِ الطَّرِيقِ الْغَرْبِيِّ',
				note: 'بِ adalah ḥarf jarr, sehingga اسْتِخْدَامِ majrūr dan muḍāf. الطَّرِيقِ adalah muḍāf ilaih, dan الْغَرْبِيِّ adalah na‘at-nya yang majrūr dan ma‘rifah.',
				sources: [s.makhfudat, s.naat]
			},
			{
				id: 'n5',
				lineIndex: 4,
				phrase: 'أَنْ تَنْتَهِيَ الْأَعْمَالُ',
				note: 'أَنْ adalah salah satu nāṣib, sehingga fi‘il muḍāri‘ sesudahnya manṣūb: تَنْتَهِيَ berakhir fatḥah yang tampak pada yā’. الْأَعْمَالُ adalah fā‘il yang marfū‘.',
				sources: [s.af_al, s.qatrTaqdir, s.fail],
				caveat:
					'Kedudukan مِنَ الْمُتَوَقَّعِ sebagai khabar yang didahulukan dan أَنْ ... sebagai mubtada’ muakhkhar adalah analisis umum nahwu yang diterapkan penulis; tidak ada bab sumber khusus untuk itu.'
			}
		],
		criticalNote:
			'مِنَ الْمُتَوَقَّعِ menandai perkiraan, bukan kepastian. أُخْرَى menerangkan طُرُقًا (jamak benda) dan berbentuk feminin tunggal. Teks tidak menyebut jalan mana yang ditempuh bus; jalan barat hanya disarankan kepada para pengemudi.',
		status: 'draft'
	},
	{
		id: 'pemberitahuan-jadwal-ujian',
		kind: 'pemberitahuan',
		level: 3,
		title: 'Pemberitahuan perubahan jadwal ujian',
		titleAr: 'إِشْعَارٌ بِتَغْيِيرِ مَوْعِدِ الِامْتِحَانِ',
		aim: 'Membaca pemberitahuan perubahan: apa yang berubah, dari kapan ke kapan, dan apa yang harus dilakukan.',
		lines: [
			{
				arabic: 'نُعْلِمُ جَمِيعَ الطُّلَّابِ بِأَنَّ مَوْعِدَ امْتِحَانِ الِاقْتِصَادِ قَدْ تَغَيَّرَ.',
				translation: 'Kami memberi tahu semua mahasiswa bahwa jadwal ujian Ekonomi telah berubah.'
			},
			{
				arabic: 'كَانَ الِامْتِحَانُ مُقَرَّرًا يَوْمَ الْأَحَدِ، وَلَكِنَّهُ نُقِلَ إِلَى يَوْمِ الثُّلَاثَاءِ.',
				translation: 'Ujian semula dijadwalkan pada hari Ahad, tetapi dipindahkan ke hari Selasa.'
			},
			{
				arabic: 'وَسَيُجْرَى الِامْتِحَانُ فِي الْقَاعَةِ الْكُبْرَى فِي السَّاعَةِ الْعَاشِرَةِ صَبَاحًا.',
				translation: 'Ujian akan diselenggarakan di aula utama pukul sepuluh pagi.'
			},
			{
				arabic: 'وَإِذَا كَانَ لَدَيْكُمْ تَعَارُضٌ مَعَ هَذَا الْمَوْعِدِ فَقَدِّمُوا طَلَبًا إِلَى الْإِدَارَةِ قَبْلَ يَوْمِ الِاثْنَيْنِ.',
				translation:
					'Jika jadwal Anda bentrok dengan waktu ini, ajukan permohonan kepada bagian administrasi sebelum hari Senin.'
			},
			{
				arabic: 'نَتَمَنَّى لَكُمُ التَّوْفِيقَ.',
				translation: 'Kami berharap Anda berhasil.'
			}
		],
		glosses: [
			{
				form: 'إِشْعَارٌ',
				lemma: 'إِشْعَار',
				meaning: 'pemberitahuan',
				link: { kind: 'lemma', id: 'ishaar' }
			},
			{
				form: 'بِتَغْيِيرِ',
				lemma: 'تَغْيِير',
				meaning: 'tentang perubahan',
				link: { kind: 'lemma', id: 'taghyir' }
			},
			{
				form: 'مَوْعِدِ',
				lemma: 'مَوْعِد',
				meaning: 'jadwal, waktu yang ditetapkan',
				link: { kind: 'kosakata', id: 'msa-mawid' }
			},
			{
				form: 'الِامْتِحَانِ',
				lemma: 'اِمْتِحَان',
				meaning: 'ujian',
				link: { kind: 'kosakata', id: 'msa-imtihan' }
			},
			{
				form: 'نُعْلِمُ',
				lemma: 'أَعْلَمَ',
				meaning: 'kami memberi tahu',
				link: { kind: 'akar', slug: 'alm' }
			},
			{
				form: 'جَمِيعَ',
				lemma: 'جَمِيع',
				meaning: 'semua',
				link: { kind: 'akar', slug: 'jma' }
			},
			{
				form: 'الطُّلَّابِ',
				lemma: 'طَالِب',
				meaning: 'para mahasiswa',
				link: { kind: 'kosakata', id: 'msa-talib' }
			},
			{
				form: 'الِاقْتِصَادِ',
				lemma: 'اِقْتِصَاد',
				meaning: 'ekonomi',
				link: { kind: 'kosakata', id: 'msa-iqtisad' }
			},
			{
				form: 'تَغَيَّرَ',
				lemma: 'تَغَيَّرَ',
				meaning: 'berubah',
				link: { kind: 'lemma', id: 'taghayyara' }
			},
			{
				form: 'مُقَرَّرًا',
				lemma: 'مُقَرَّر',
				meaning: 'dijadwalkan, ditetapkan',
				link: { kind: 'akar', slug: 'qrr' }
			},
			{
				form: 'الْأَحَدِ',
				lemma: 'الْأَحَد',
				meaning: 'hari Ahad (Minggu)',
				link: { kind: 'lemma', id: 'ahad' }
			},
			{ form: 'نُقِلَ', lemma: 'نَقَلَ', meaning: 'dipindahkan', link: { kind: 'lemma', id: 'naqala' } },
			{
				form: 'الثُّلَاثَاءِ',
				lemma: 'الثُّلَاثَاء',
				meaning: 'hari Selasa',
				link: { kind: 'lemma', id: 'thulatha' }
			},
			{
				form: 'سَيُجْرَى',
				lemma: 'أَجْرَى',
				meaning: 'akan diselenggarakan',
				link: { kind: 'lemma', id: 'ajra' }
			},
			{
				form: 'الْقَاعَةِ',
				lemma: 'قَاعَة',
				meaning: 'aula, ruang besar',
				link: { kind: 'lemma', id: 'qaa' }
			},
			{
				form: 'الْكُبْرَى',
				lemma: 'كُبْرَى',
				meaning: 'yang terbesar, utama (bentuk feminin dari أَكْبَر)',
				link: { kind: 'lemma', id: 'kubra' }
			},
			{
				form: 'تَعَارُضٌ',
				lemma: 'تَعَارُض',
				meaning: 'bentrok, pertentangan',
				link: { kind: 'lemma', id: 'taarud' }
			},
			{
				form: 'فَقَدِّمُوا',
				lemma: 'قَدَّمَ',
				meaning: 'maka ajukanlah',
				link: { kind: 'akar', slug: 'qdm' }
			},
			{
				form: 'طَلَبًا',
				lemma: 'طَلَب',
				meaning: 'permohonan',
				link: { kind: 'kosakata', id: 'msa-talab' }
			},
			{
				form: 'الْإِدَارَةِ',
				lemma: 'إِدَارَة',
				meaning: 'bagian administrasi',
				link: { kind: 'akar', slug: 'dwr' }
			},
			{
				form: 'الِاثْنَيْنِ',
				lemma: 'الِاثْنَيْن',
				meaning: 'hari Senin',
				link: { kind: 'lemma', id: 'ithnayn' }
			},
			{
				form: 'نَتَمَنَّى',
				lemma: 'تَمَنَّى',
				meaning: 'kami berharap',
				link: { kind: 'lemma', id: 'tamanna' }
			},
			{
				form: 'التَّوْفِيقَ',
				lemma: 'تَوْفِيق',
				meaning: 'keberhasilan; bandingkan kata serapan taufik',
				link: { kind: 'lemma', id: 'tawfiq' }
			}
		],
		questions: [
			{
				id: 'q1',
				skill: 'gagasan',
				prompt: 'Apa yang berubah menurut pemberitahuan ini?',
				choices: [
					'Tempat ujian, dari laboratorium ke aula',
					'Hari ujian, dari Ahad ke Selasa',
					'Mata ujian, dari Ekonomi ke Komputer'
				],
				correct: 1,
				reason:
					'كَانَ ... يَوْمَ الْأَحَدِ وَلَكِنَّهُ نُقِلَ إِلَى يَوْمِ الثُّلَاثَاءِ: jadwal lama Ahad, jadwal baru Selasa.'
			},
			{
				id: 'q2',
				skill: 'rincian',
				prompt: 'Di mana dan kapan ujian diselenggarakan?',
				choices: [
					'Di ruang kuliah kedua pukul sembilan pagi',
					'Di laboratorium pukul sepuluh pagi',
					'Di aula utama pukul sepuluh pagi'
				],
				correct: 2,
				reason: 'فِي الْقَاعَةِ الْكُبْرَى فِي السَّاعَةِ الْعَاشِرَةِ صَبَاحًا.'
			},
			{
				id: 'q3',
				skill: 'rincian',
				prompt: 'Apa yang harus dilakukan mahasiswa yang jadwalnya bentrok?',
				choices: [
					'Mengajukan permohonan kepada bagian administrasi sebelum hari Senin',
					'Datang ke ujian pada hari Ahad',
					'Menunggu ujian susulan tanpa mengajukan apa pun'
				],
				correct: 0,
				reason: 'Jawaban syarat adalah perintah فَقَدِّمُوا طَلَبًا إِلَى الْإِدَارَةِ قَبْلَ يَوْمِ الِاثْنَيْنِ.'
			},
			{
				id: 'q4',
				skill: 'batas-teks',
				prompt: 'Hal apa yang tidak dinyatakan dalam pemberitahuan?',
				choices: ['Hari ujian yang baru', 'Alasan ujian dipindahkan', 'Tempat ujian'],
				correct: 1,
				reason:
					'Hari baru ada di kalimat kedua dan tempat di kalimat ketiga. Teks tidak memberi alasan pemindahan.'
			}
		],
		irab: [
			{
				id: 'n1',
				lineIndex: 0,
				phrase: 'بِأَنَّ مَوْعِدَ امْتِحَانِ الِاقْتِصَادِ قَدْ تَغَيَّرَ',
				note: 'أَنَّ termasuk إِنَّ dan saudara-saudaranya: ia me-naṣab-kan ism dan me-rafa‘-kan khabar. Ism-nya مَوْعِدَ manṣūb (fatḥah) dan muḍāf, امْتِحَانِ adalah muḍāf ilaih yang juga muḍāf, dan الِاقْتِصَادِ adalah muḍāf ilaih terakhir. Khabar-nya adalah kalimat قَدْ تَغَيَّرَ.',
				sources: [s.kanaInna],
				caveat:
					'Khabar berupa kalimat dan huruf بِ sebelum أَنَّ tidak dibahas pada bab sumber; penulis menerapkan kaidah umum.'
			},
			{
				id: 'n2',
				lineIndex: 1,
				phrase: 'كَانَ الِامْتِحَانُ مُقَرَّرًا',
				note: 'كَانَ me-rafa‘-kan ism dan me-naṣab-kan khabar. الِامْتِحَانُ adalah ism kāna yang marfū‘ (ḍammah) dan مُقَرَّرًا adalah khabar-nya yang manṣūb (fatḥah dan tanwin).',
				sources: [s.kanaInna]
			},
			{
				id: 'n3',
				lineIndex: 1,
				phrase: 'وَلَكِنَّهُ نُقِلَ',
				note: 'لَكِنَّ termasuk saudara إِنَّ, sehingga ism-nya manṣūb. Di sini ism-nya adalah ḍamīr هُ (berkedudukan naṣb) yang merujuk الِامْتِحَانُ. Khabar-nya adalah kalimat نُقِلَ; fi‘il pasif itu memiliki nā’ib al-fā‘il berupa ḍamīr tersembunyi.',
				sources: [s.kanaInna, s.naibFail],
				caveat: 'Rujukan ḍamīr tersembunyi kepada الِامْتِحَانُ adalah keterangan penulis.'
			},
			{
				id: 'n4',
				lineIndex: 3,
				phrase: 'إِذَا كَانَ لَدَيْكُمْ تَعَارُضٌ',
				note: 'كَانَ me-rafa‘-kan ism dan me-naṣab-kan khabar. Khabar-nya adalah لَدَيْكُمْ (keterangan yang berkedudukan naṣb dan berkaitan dengan kata yang dihilangkan) yang didahulukan, dan ism-nya adalah تَعَارُضٌ yang marfū‘ dan diakhirkan.',
				sources: [s.kanaInna],
				caveat:
					'Khabar berupa keterangan yang didahulukan atas ism kāna, dan kaitannya dengan kata yang dihilangkan (seperti مَوْجُودًا), adalah penerapan penulis; bab sumber tidak membahas keduanya.'
			},
			{
				id: 'n5',
				lineIndex: 3,
				phrase: 'فَقَدِّمُوا طَلَبًا',
				note: 'Jawaban syarat berupa perintah tidak dapat langsung mengikuti adat syarat, sehingga diawali فَـ. طَلَبًا adalah maf‘ūl bih yang manṣūb.',
				sources: [s.qatrJawab, s.mafulBih],
				caveat:
					'Bab sumber menyebut aturan ini untuk adat syarat seperti إِنْ; menerapkannya pada إِذَا adalah penyamaan oleh penulis.'
			}
		],
		criticalNote:
			'Pemberitahuan tidak memberi alasan pemindahan. التَّوْفِيق dalam ucapan penutup adalah ungkapan harapan keberhasilan yang lazim di teks resmi; kata itu juga dipakai dalam konteks keagamaan, jadi terjemahan mengikuti konteks. Nuansa keagamaannya masuk daftar tinjauan ustadz.',
		status: 'draft'
	},
	{
		id: 'lowongan-layanan-pelanggan',
		kind: 'lowongan',
		level: 3,
		title: 'Iklan lowongan: bagian layanan pelanggan',
		titleAr: 'إِعْلَانُ وَظِيفَةٍ',
		aim: 'Membedakan syarat wajib dari preferensi, dan membaca jadwal serta cara melamar.',
		lines: [
			{
				arabic: 'تُعْلِنُ شَرِكَةٌ كَبِيرَةٌ عَنْ حَاجَتِهَا إِلَى مُوَظَّفٍ فِي قِسْمِ خِدْمَةِ الْعُمَلَاءِ.',
				translation:
					'Sebuah perusahaan besar mengumumkan kebutuhannya akan seorang pegawai di bagian layanan pelanggan.'
			},
			{
				arabic: 'يُشْتَرَطُ أَنْ يَكُونَ طَالِبُ الْوَظِيفَةِ حَاصِلًا عَلَى شَهَادَةٍ مِنْ جَامِعَةٍ.',
				translation: 'Disyaratkan pelamar memiliki ijazah dari sebuah universitas.'
			},
			{
				arabic: 'وَيُفَضَّلُ مَنْ يُتْقِنُ لُغَتَيْنِ.',
				translation: 'Dan diutamakan orang yang menguasai dua bahasa.'
			},
			{
				arabic: 'يَبْدَأُ الْعَمَلُ فِي بِدَايَةِ الشَّهْرِ الْقَادِمِ، وَالرَّاتِبُ حَسَبَ الْخِبْرَةِ.',
				translation: 'Pekerjaan dimulai pada awal bulan depan, dan gaji sesuai pengalaman.'
			},
			{
				arabic: 'تُقَدَّمُ الطَّلَبَاتُ عَنْ طَرِيقِ مَوْقِعِ الشَّرِكَةِ الْإِلِكْتْرُونِيِّ قَبْلَ نِهَايَةِ هَذَا الشَّهْرِ.',
				translation: 'Permohonan diajukan melalui situs web perusahaan sebelum akhir bulan ini.'
			}
		],
		glosses: [
			{
				form: 'إِعْلَانُ',
				lemma: 'إِعْلَان',
				meaning: 'iklan, pengumuman',
				link: { kind: 'akar', slug: 'aln' }
			},
			{
				form: 'وَظِيفَةٍ',
				lemma: 'وَظِيفَة',
				meaning: 'pekerjaan, jabatan',
				link: { kind: 'kosakata', id: 'msa-wazifah' }
			},
			{
				form: 'شَرِكَةٌ',
				lemma: 'شَرِكَة',
				meaning: 'perusahaan',
				link: { kind: 'kosakata', id: 'msa-sharikah' }
			},
			{
				form: 'كَبِيرَةٌ',
				lemma: 'كَبِير',
				meaning: 'besar',
				link: { kind: 'kosakata', id: 'msa-kabir' }
			},
			{
				form: 'حَاجَتِهَا',
				lemma: 'حَاجَة',
				meaning: 'kebutuhannya',
				link: { kind: 'lemma', id: 'haja' }
			},
			{
				form: 'مُوَظَّفٍ',
				lemma: 'مُوَظَّف',
				meaning: 'pegawai',
				link: { kind: 'kosakata', id: 'msa-muwazzaf' }
			},
			{ form: 'قِسْمِ', lemma: 'قِسْم', meaning: 'bagian, seksi', link: { kind: 'lemma', id: 'qism' } },
			{
				form: 'خِدْمَةِ',
				lemma: 'خِدْمَة',
				meaning: 'layanan',
				link: { kind: 'kosakata', id: 'msa-khidmah' }
			},
			{
				form: 'الْعُمَلَاءِ',
				lemma: 'عَمِيل',
				meaning: 'para pelanggan, klien',
				link: { kind: 'kosakata', id: 'msa-amil-client' }
			},
			{
				form: 'يُشْتَرَطُ',
				lemma: 'اِشْتَرَطَ',
				meaning: 'disyaratkan',
				link: { kind: 'lemma', id: 'ishtarata' }
			},
			{
				form: 'طَالِبُ',
				lemma: 'طَالِب',
				meaning: 'pencari, peminta',
				link: { kind: 'akar', slug: 'tlb' },
				note: 'Akar ط ل ب berarti meminta atau mencari: طَالِبُ الْوَظِيفَةِ adalah pencari kerja. Di tempat lain طَالِب berarti pelajar.'
			},
			{
				form: 'حَاصِلًا',
				lemma: 'حَاصِل',
				meaning: 'yang telah memperoleh',
				link: { kind: 'lemma', id: 'hasil' },
				note: 'Dengan عَلَى: حَاصِلٌ عَلَى “telah memperoleh”.'
			},
			{
				form: 'شَهَادَةٍ',
				lemma: 'شَهَادَة',
				meaning: 'sertifikat, ijazah',
				link: { kind: 'kosakata', id: 'msa-shahadah' }
			},
			{
				form: 'جَامِعَةٍ',
				lemma: 'جَامِعَة',
				meaning: 'universitas',
				link: { kind: 'kosakata', id: 'msa-jamiah' }
			},
			{
				form: 'يُفَضَّلُ',
				lemma: 'فَضَّلَ',
				meaning: 'diutamakan',
				link: { kind: 'lemma', id: 'faddala' }
			},
			{
				form: 'يُتْقِنُ',
				lemma: 'أَتْقَنَ',
				meaning: 'menguasai dengan baik',
				link: { kind: 'lemma', id: 'atqana' }
			},
			{
				form: 'لُغَتَيْنِ',
				lemma: 'لُغَة',
				meaning: 'dua bahasa',
				link: { kind: 'lemma', id: 'lugha' }
			},
			{
				form: 'يَبْدَأُ',
				lemma: 'بَدَأَ',
				meaning: 'mulai, dimulai',
				link: { kind: 'akar', slug: 'bda' }
			},
			{
				form: 'بِدَايَةِ',
				lemma: 'بِدَايَة',
				meaning: 'awal',
				link: { kind: 'akar', slug: 'bda' }
			},
			{
				form: 'الرَّاتِبُ',
				lemma: 'رَاتِب',
				meaning: 'gaji',
				link: { kind: 'kosakata', id: 'msa-ratib' }
			},
			{
				form: 'حَسَبَ',
				lemma: 'حَسَب',
				meaning: 'sesuai dengan',
				link: { kind: 'lemma', id: 'hasab' },
				note: 'Di sini حَسَبَ berakhir fatḥah dan berfungsi sebagai muḍāf bagi الْخِبْرَةِ (majrūr).'
			},
			{
				form: 'الْخِبْرَةِ',
				lemma: 'خِبْرَة',
				meaning: 'pengalaman',
				link: { kind: 'akar', slug: 'khbr' }
			},
			{
				form: 'تُقَدَّمُ',
				lemma: 'قَدَّمَ',
				meaning: 'diajukan',
				link: { kind: 'akar', slug: 'qdm' }
			},
			{
				form: 'الطَّلَبَاتُ',
				lemma: 'طَلَب',
				meaning: 'permohonan (jamak)',
				link: { kind: 'kosakata', id: 'msa-talab' }
			},
			{
				form: 'مَوْقِعِ الشَّرِكَةِ الْإِلِكْتْرُونِيِّ',
				lemma: 'مَوْقِعٌ إِلِكْتْرُونِيٌّ',
				meaning: 'situs web perusahaan',
				link: { kind: 'kosakata', id: 'msa-mawqi-iliktruni' }
			},
			{
				form: 'طَرِيقِ',
				lemma: 'طَرِيق',
				meaning: 'jalan, jalur',
				link: { kind: 'kosakata', id: 'msa-tariq' },
				note: 'عَنْ طَرِيقِ adalah ungkapan “melalui”.'
			}
		],
		questions: [
			{
				id: 'q1',
				skill: 'gagasan',
				prompt: 'Apa isi pokok iklan ini?',
				choices: [
					'Sebuah perusahaan mencari pegawai untuk bagian layanan pelanggan',
					'Sebuah universitas membuka pendaftaran mahasiswa',
					'Sebuah perusahaan mengumumkan laba tahunan'
				],
				correct: 0,
				reason: 'Kalimat pertama: تُعْلِنُ شَرِكَةٌ ... عَنْ حَاجَتِهَا إِلَى مُوَظَّفٍ فِي قِسْمِ خِدْمَةِ الْعُمَلَاءِ.'
			},
			{
				id: 'q2',
				skill: 'rincian',
				prompt: 'Mana yang merupakan syarat wajib?',
				choices: [
					'Menguasai dua bahasa',
					'Memiliki ijazah dari universitas',
					'Berpengalaman beberapa tahun'
				],
				correct: 1,
				reason:
					'يُشْتَرَطُ menandai syarat wajib: حَاصِلًا عَلَى شَهَادَةٍ مِنْ جَامِعَةٍ. Dua bahasa hanya diutamakan, dan teks tidak menyebut lama pengalaman.'
			},
			{
				id: 'q3',
				skill: 'istilah',
				prompt: 'Apa arti وَيُفَضَّلُ مَنْ يُتْقِنُ لُغَتَيْنِ?',
				choices: [
					'Hanya yang menguasai dua bahasa boleh melamar',
					'Pelamar yang menguasai dua bahasa lebih diutamakan',
					'Dua bahasa dipelajari setelah diterima'
				],
				correct: 1,
				reason: 'يُفَضَّلُ menyatakan preferensi, berbeda dari يُشْتَرَطُ yang menyatakan syarat.'
			},
			{
				id: 'q4',
				skill: 'batas-teks',
				prompt: 'Hal apa yang tidak disebut oleh teks?',
				choices: [
					'Besar gaji dalam angka',
					'Bahwa gaji disesuaikan dengan pengalaman',
					'Bahwa pekerjaan dimulai bulan depan'
				],
				correct: 0,
				reason:
					'وَالرَّاتِبُ حَسَبَ الْخِبْرَةِ hanya mengatakan gaji menyesuaikan pengalaman; tidak ada angka atau mata uang.'
			},
			{
				id: 'q5',
				skill: 'rincian',
				prompt: 'Bagaimana dan sampai kapan permohonan diajukan?',
				choices: [
					'Lewat situs web perusahaan sebelum akhir bulan ini',
					'Datang langsung pada awal bulan depan',
					'Lewat surel kepada direktur sebelum pekan depan'
				],
				correct: 0,
				reason: 'عَنْ طَرِيقِ مَوْقِعِ الشَّرِكَةِ الْإِلِكْتْرُونِيِّ قَبْلَ نِهَايَةِ هَذَا الشَّهْرِ.'
			}
		],
		irab: [
			{
				id: 'n1',
				lineIndex: 1,
				phrase: 'يُشْتَرَطُ أَنْ يَكُونَ طَالِبُ الْوَظِيفَةِ حَاصِلًا',
				note: 'أَنْ adalah nāṣib, sehingga يَكُونَ manṣūb (fatḥah). يَكُونَ adalah bentuk muḍāri‘ dari كَانَ dan beramal sama: ism-nya طَالِبُ yang marfū‘ dan muḍāf, dan khabar-nya حَاصِلًا yang manṣūb. Seluruh klausa أَنْ ... menjadi pengganti pelaku bagi يُشْتَرَطُ.',
				sources: [s.af_al, s.kanaInna, s.naibFail],
				caveat:
					'Penyebutan klausa أَنْ ... sebagai pengganti pelaku (nā’ib al-fā‘il) adalah penerapan penulis; bab sumber tidak membahas klausa maṣdar.'
			},
			{
				id: 'n2',
				lineIndex: 2,
				phrase: 'وَيُفَضَّلُ مَنْ يُتْقِنُ',
				note: 'مَنْ adalah isim mawṣūl yang bentuknya sama untuk semua jenis dan bilangan. Di sini ia nā’ib al-fā‘il bagi يُفَضَّلُ (berkedudukan rafa‘), dan يُتْقِنُ لُغَتَيْنِ adalah ṣilah-nya.',
				sources: [s.aqilMawsul, s.naibFail],
				caveat:
					'Sumber hanya menyatakan مَنْ sebagai isim mawṣūl; kedudukannya sebagai nā’ib al-fā‘il adalah penerapan penulis.'
			},
			{
				id: 'n3',
				lineIndex: 2,
				phrase: 'لُغَتَيْنِ',
				note: 'لُغَتَيْنِ adalah maf‘ūl bih bagi يُتْقِنُ, sehingga manṣūb. Sebagai mutsanna, tanda naṣab-nya adalah yā’ (bukan alif); nūn sesudahnya bukan tanda i‘rāb.',
				sources: [s.mafulBih, s.qatrTypes]
			},
			{
				id: 'n4',
				lineIndex: 4,
				phrase: 'مَوْقِعِ الشَّرِكَةِ الْإِلِكْتْرُونِيِّ',
				note: 'مَوْقِعِ adalah muḍāf, الشَّرِكَةِ adalah muḍāf ilaih, dan الْإِلِكْتْرُونِيِّ adalah na‘at. Karena الشَّرِكَةِ feminin sedangkan الْإِلِكْتْرُونِيِّ maskulin, na‘at itu menerangkan مَوْقِعِ (maskulin), bukan الشَّرِكَةِ.',
				sources: [s.makhfudat, s.naat, s.qatrNaat],
				caveat:
					'Penggunaan gender sebagai penentu rujukan adalah penjelasan penulis. Sumber hanya menyatakan na‘at mengikuti man‘ūt dalam gender bila me-rafa‘-kan ḍamīr mustatir.'
			},
			{
				id: 'n5',
				lineIndex: 4,
				phrase: 'تُقَدَّمُ الطَّلَبَاتُ',
				note: 'تُقَدَّمُ adalah fi‘il pasif (awalnya diḍammahkan, huruf sebelum akhir difatḥahkan). الطَّلَبَاتُ adalah nā’ib al-fā‘il yang marfū‘.',
				sources: [s.naibFail]
			}
		],
		criticalNote:
			'يُشْتَرَطُ menandai syarat wajib, sedangkan يُفَضَّلُ hanya preferensi. وَالرَّاتِبُ حَسَبَ الْخِبْرَةِ tidak menyebut jumlah gaji. طَالِب dalam طَالِبُ الْوَظِيفَةِ berarti pencari, bukan pelajar.',
		status: 'draft'
	}
];

export const formalReadingTextsB = { readings } as const;
