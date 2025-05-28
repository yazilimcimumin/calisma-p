/**
 * Türkçe Soru Veritabanı
 * Farklı konular ve seviyeler için Türkçe sorular içerir
 */

const turkceVeriTabani = {
  /*
   * VERITABANI YAPISI:
   * 
   * "seviye_ders_konu": [
   *   {
   *     id: "benzersiz_id",
   *     text: "Soru metni",
   *     type: "soru_tipi", // çoktan_seçmeli, doğru_yanlış, boşluk_doldurma, açık_uçlu
   *     options: [ // Çoktan seçmeli sorular için
   *       { id: "A", text: "Seçenek A" },
   *       { id: "B", text: "Seçenek B" },
   *       { id: "C", text: "Seçenek C" },
   *       { id: "D", text: "Seçenek D" }
   *     ],
   *     correctAnswer: "Doğru cevap", // Çoktan seçmelide şık ID'si, doğru/yanlışta "doğru" veya "yanlış"
   *     explanation: "Açıklama metni",
   *     difficulty: "zorluk_seviyesi" // kolay, orta, zor
   *   }
   * ]
   */
  
  // ==================== ORTAOKUL ====================
  
  // -------------------- 5. SINIF --------------------
  
  // -------------------- 6. SINIF --------------------
  
  // -------------------- 7. SINIF --------------------
  
  // 7. Sınıf Fen Bilimleri - Hücre ve Bölünmeler
  "7_sinif_fen_hucre": [
    {
      id: "fen_7_h_001",
      text: "Aşağıdakilerden hangisi hayvan hücresinde bulunup, bitki hücresinde bulunmaz?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "Mitokondri" },
        { id: "B", text: "Hücre zarı" },
        { id: "C", text: "Sentrozom" },
        { id: "D", text: "Sitoplazma" }
      ],
      correctAnswer: "C",
      explanation: "Sentrozom, hayvan hücrelerinde bulunan ancak bitki hücrelerinde bulunmayan bir organeldir. Hücre bölünmesi sırasında iğ ipliklerinin oluşumunda görev alır.",
      difficulty: "orta"
    },
    {
      id: "fen_7_h_002",
      text: "Aşağıdakilerden hangisi bitki hücresinde bulunup, hayvan hücresinde bulunmaz?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "Hücre duvarı" },
        { id: "B", text: "Mitokondri" },
        { id: "C", text: "Golgi aygıtı" },
        { id: "D", text: "Lizozom" }
      ],
      correctAnswer: "A",
      explanation: "Hücre duvarı, bitki hücrelerinde bulunan ancak hayvan hücrelerinde bulunmayan bir yapıdır. Bitkiye dayanıklılık ve destek sağlar.",
      difficulty: "kolay"
    },
    {
      id: "fen_7_h_003",
      text: "Mitoz bölünme ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "Vücut hücrelerinde gerçekleşir." },
        { id: "B", text: "Bölünme sonucu iki yeni hücre oluşur." },
        { id: "C", text: "Oluşan hücreler, ana hücreden farklı özelliklere sahiptir." },
        { id: "D", text: "Büyüme, gelişme ve yenilenme amaçlı gerçekleşir." }
      ],
      correctAnswer: "C",
      explanation: "Mitoz bölünme sonucu oluşan hücreler, ana hücre ile aynı genetik özelliklere sahiptir. Oluşan hücreler, ana hücreden farklı özelliklere sahip değildir.",
      difficulty: "orta"
    },
    {
      id: "fen_7_h_004",
      text: "Aşağıdakilerden hangisi mayoz bölünmenin özelliklerinden biri değildir?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "Eşeyli üremede görev alır." },
        { id: "B", text: "Sonucunda dört yeni hücre oluşur." },
        { id: "C", text: "Kromozom sayısı yarıya iner." },
        { id: "D", text: "Vücuttaki tüm hücrelerde gerçekleşir." }
      ],
      correctAnswer: "D",
      explanation: "Mayoz bölünme, vücuttaki tüm hücrelerde değil, sadece üreme ana hücrelerinde (eşey hücrelerinde) gerçekleşir.",
      difficulty: "zor"
    }
  ],
  
  // 7. Sınıf Fen Bilimleri - Kuvvet ve Enerji
  "7_sinif_fen_kuvvet": [
    {
      id: "fen_7_k_001",
      text: "Aşağıdakilerden hangisi kinetik enerjiye bir örnektir?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "Masada duran kitap" },
        { id: "B", text: "Gerili yay" },
        { id: "C", text: "Koşan çocuk" },
        { id: "D", text: "Havada asılı duran balon" }
      ],
      correctAnswer: "C",
      explanation: "Kinetik enerji, hareket enerjisidir. Koşan çocuk hareket halinde olduğu için kinetik enerjiye sahiptir.",
      difficulty: "kolay"
    },
    {
      id: "fen_7_k_002",
      text: "Aşağıdakilerden hangisi potansiyel enerjiye bir örnektir?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "Akan su" },
        { id: "B", text: "Rafa konulmuş kitap" },
        { id: "C", text: "Hareket halindeki araba" },
        { id: "D", text: "Dönen pervane" }
      ],
      correctAnswer: "B",
      explanation: "Potansiyel enerji, konum veya durum enerjisidir. Rafa konulmuş kitap, yerden yüksekte olduğu için yerçekimi potansiyel enerjisine sahiptir.",
      difficulty: "kolay"
    }
  ],
  
  // 7. Sınıf Sosyal Bilgiler - Türk Tarihi
  "7_sinif_sosyal_turk_tarihi": [
    {
      id: "sos_7_t_001",
      text: "Aşağıdakilerden hangisi İslamiyet öncesi Türk devletlerinden biri değildir?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "Hun İmparatorluğu" },
        { id: "B", text: "Göktürk Devleti" },
        { id: "C", text: "Uygur Devleti" },
        { id: "D", text: "Selçuklu Devleti" }
      ],
      correctAnswer: "D",
      explanation: "Selçuklu Devleti, İslamiyet'in kabulünden sonra kurulan bir Türk devletidir. Hun İmparatorluğu, Göktürk Devleti ve Uygur Devleti İslamiyet öncesi Türk devletleridir.",
      difficulty: "kolay"
    },
    {
      id: "sos_7_t_002",
      text: "Aşağıdakilerden hangisi Osmanlı Devleti'nin kuruluş döneminde yaşanan gelişmelerden biri değildir?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "Bursa'nın fethi" },
        { id: "B", text: "İstanbul'un fethi" },
        { id: "C", text: "Söğüt ve Domaniç'in alınması" },
        { id: "D", text: "İznik'in fethi" }
      ],
      correctAnswer: "B",
      explanation: "İstanbul'un fethi, Osmanlı Devleti'nin yükselme döneminde, Fatih Sultan Mehmet zamanında (1453) gerçekleşmiştir. Diğer seçenekler kuruluş döneminde yaşanan gelişmelerdir.",
      difficulty: "orta"
    },
    {
      id: "sos_7_t_003",
      text: "Aşağıdakilerden hangisi Kurtuluş Savaşı'nda imzalanan antlaşmalardan biri değildir?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "Mudanya Ateşkes Antlaşması" },
        { id: "B", text: "Ankara Antlaşması" },
        { id: "C", text: "Lozan Barış Antlaşması" },
        { id: "D", text: "Sevr Antlaşması" }
      ],
      correctAnswer: "D",
      explanation: "Sevr Antlaşması, Kurtuluş Savaşı sırasında imzalanan bir antlaşma değildir. Osmanlı Devleti'nin I. Dünya Savaşı sonunda imzaladığı ve Türk milleti tarafından kabul edilmeyen bir antlaşmadır.",
      difficulty: "orta"
    }
  ],
  
  // 7. Sınıf Sosyal Bilgiler - Coğrafya
  "7_sinif_sosyal_cografya": [
    {
      id: "sos_7_c_001",
      text: "Aşağıdakilerden hangisi Türkiye'nin iklim özelliklerini etkileyen faktörlerden biri değildir?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "Dağların uzanış yönü" },
        { id: "B", text: "Denizlere olan uzaklık" },
        { id: "C", text: "Yükselti" },
        { id: "D", text: "Nüfus yoğunluğu" }
      ],
      correctAnswer: "D",
      explanation: "Nüfus yoğunluğu, bir bölgenin iklim özelliklerini etkileyen doğal bir faktör değildir. Dağların uzanış yönü, denizlere olan uzaklık ve yükselti iklimi etkileyen doğal faktörlerdir.",
      difficulty: "orta"
    },
    {
      id: "sos_7_c_002",
      text: "Aşağıdakilerden hangisi Türkiye'nin başlıca gölleri arasında yer almaz?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "Van Gölü" },
        { id: "B", text: "Tuz Gölü" },
        { id: "C", text: "Beyşehir Gölü" },
        { id: "D", text: "Hazar Gölü" }
      ],
      correctAnswer: "D",
      explanation: "Hazar Gölü, Türkiye'de değil, Asya ve Avrupa kıtaları arasında yer alan dünyanın en büyük gölüdür. Van Gölü, Tuz Gölü ve Beyşehir Gölü Türkiye'nin önemli gölleridir.",
      difficulty: "zor"
    }
  ],
  
  // -------------------- 8. SINIF --------------------
  
  // 8. Sınıf Matematik - Üslü İfadeler
  "8_sinif_matematik_uslu_ifadeler": [
    {
      id: "mat_8_u_001",
      text: "2^3 × 2^4 işleminin sonucu kaçtır?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "2^7" },
        { id: "B", text: "2^12" },
        { id: "C", text: "4^7" },
        { id: "D", text: "8^7" }
      ],
      correctAnswer: "A",
      explanation: "Aynı tabanlı üslü sayıların çarpımında, taban aynı kalır ve üsler toplanır: 2^3 × 2^4 = 2^(3+4) = 2^7",
      difficulty: "kolay"
    },
    {
      id: "mat_8_u_002",
      text: "3^5 ÷ 3^2 işleminin sonucu kaçtır?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "3^3" },
        { id: "B", text: "3^7" },
        { id: "C", text: "3^10" },
        { id: "D", text: "3^2.5" }
      ],
      correctAnswer: "A",
      explanation: "Aynı tabanlı üslü sayıların bölümünde, taban aynı kalır ve üsler çıkarılır: 3^5 ÷ 3^2 = 3^(5-2) = 3^3",
      difficulty: "kolay"
    },
    {
      id: "mat_8_u_003",
      text: "(2^3)^2 işleminin sonucu kaçtır?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "2^5" },
        { id: "B", text: "2^6" },
        { id: "C", text: "2^9" },
        { id: "D", text: "4^3" }
      ],
      correctAnswer: "B",
      explanation: "Üslü bir ifadenin kuvveti alınırken, üsler çarpılır: (2^3)^2 = 2^(3×2) = 2^6",
      difficulty: "orta"
    },
    {
      id: "mat_8_u_004",
      text: "2^(-3) ifadesinin değeri aşağıdakilerden hangisidir?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "-8" },
        { id: "B", text: "-1/8" },
        { id: "C", text: "1/8" },
        { id: "D", text: "8" }
      ],
      correctAnswer: "C",
      explanation: "Negatif üslü ifadeler, paydaya yazılır ve üs pozitif olur: 2^(-3) = 1/(2^3) = 1/8",
      difficulty: "orta"
    },
    {
      id: "mat_8_u_005",
      text: "4^(1/2) ifadesinin değeri kaçtır?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "1" },
        { id: "B", text: "2" },
        { id: "C", text: "4" },
        { id: "D", text: "8" }
      ],
      correctAnswer: "B",
      explanation: "Kesirlı üs, köklü ifadeye dönüştürülür: 4^(1/2) = √4 = 2",
      difficulty: "zor"
    }
  ],
  
  // 8. Sınıf Matematik - Kareköklü İfadeler
  "8_sinif_matematik_karekoklu_ifadeler": [
    {
      id: "mat_8_k_001",
      text: "√36 işleminin sonucu kaçtır?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "4" },
        { id: "B", text: "6" },
        { id: "C", text: "9" },
        { id: "D", text: "12" }
      ],
      correctAnswer: "B",
      explanation: "√36 = √(6×6) = 6",
      difficulty: "kolay"
    },
    {
      id: "mat_8_k_002",
      text: "√8 + √18 işleminin sonucu aşağıdakilerden hangisidir?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "√26" },
        { id: "B", text: "5√2" },
        { id: "C", text: "3√2" },
        { id: "D", text: "2√2" }
      ],
      correctAnswer: "B",
      explanation: "√8 + √18 = √(4×2) + √(9×2) = 2√2 + 3√2 = 5√2",
      difficulty: "orta"
    },
    {
      id: "mat_8_k_003",
      text: "√12 × √3 işleminin sonucu kaçtır?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "√36" },
        { id: "B", text: "6" },
        { id: "C", text: "3√3" },
        { id: "D", text: "4√3" }
      ],
      correctAnswer: "B",
      explanation: "√12 × √3 = √(12×3) = √36 = 6",
      difficulty: "orta"
    }
  ],
  
  // 8. Sınıf Türkçe - Fiilimsiler
  "8_sinif_turkce_fiilimsiler": [
    {
      id: "tur_8_f_001",
      text: "Aşağıdaki cümlelerin hangisinde isim-fiil (mastar) kullanılmıştır?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "Yarışmayı kazanan öğrenci ödülünü aldı." },
        { id: "B", text: "Okumak, en sevdiğim hobilerden biridir." },
        { id: "C", text: "Koşarken düşüp dizini incitmiş." },
        { id: "D", text: "Gülerek içeri girdiğinde hepimiz şaşırdık." }
      ],
      correctAnswer: "B",
      explanation: "'Okumak' bir isim-fiildir. İsim-fiiller, fiil köküne -mak, -mek, -ma, -me, -ış, -iş, -uş, -üş ekleriyle oluşturulur.",
      difficulty: "kolay"
    },
    {
      id: "tur_8_f_002",
      text: "Aşağıdaki cümlelerin hangisinde sıfat-fiil (ortac) kullanılmıştır?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "Geleceğe umutla bakıyordu." },
        { id: "B", text: "Okuyarak kendini geliştirmeye çalışıyordu." },
        { id: "C", text: "Düşünmek, insanı yücelten bir eylemdir." },
        { id: "D", text: "Kırılan vazoyu üzgün bir şekilde topladı." }
      ],
      correctAnswer: "D",
      explanation: "'Kırılan' bir sıfat-fiildir. Sıfat-fiiller, fiil köküne -an, -en, -miş, -maz, -mez, -ar, -er, -dık, -dik, -acak, -ecek ekleriyle oluşturulur ve isimden önce sıfat görevi yapar.",
      difficulty: "orta"
    },
    {
      id: "tur_8_f_003",
      text: "Aşağıdaki cümlelerin hangisinde zarf-fiil (bağ-fiil) kullanılmıştır?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "Okuduğum kitap çok etkileyiciydi." },
        { id: "B", text: "Gülerek içeri girdi." },
        { id: "C", text: "Yazılmış mektuplar masada duruyordu." },
        { id: "D", text: "Yüzmek benim için vazgeçilmez bir spordur." }
      ],
      correctAnswer: "B",
      explanation: "'Gülerek' bir zarf-fiildir. Zarf-fiiller, fiil köküne -arak, -erek, -ip, -madan, -meden, -ken, -ince, -ince gibi ekler getirilerek oluşturulur ve cümlede zarf görevi yapar.",
      difficulty: "orta"
    },
    {
      id: "tur_8_f_004",
      text: "Aşağıdaki cümlelerin hangisinde fiilimsi yoktur?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "Gelen misafirleri kapıda karşıladık." },
        { id: "B", text: "Koşarak evine gitti." },
        { id: "C", text: "Okumayı çok seviyorum." },
        { id: "D", text: "Akşam yemeğini hep beraber yedik." }
      ],
      correctAnswer: "D",
      explanation: "D seçeneğindeki cümlede fiilimsi yoktur. Diğer seçeneklerde sırasıyla sıfat-fiil (gelen), zarf-fiil (koşarak) ve isim-fiil (okumayı) kullanılmıştır.",
      difficulty: "zor"
    }
  ],
  
  // 8. Sınıf Türkçe - Cümle Bilgisi
  "8_sinif_turkce_cumle_bilgisi": [
    {
      id: "tur_8_c_001",
      text: "Aşağıdaki cümlelerin hangisi yapısına göre basit cümledir?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "Hava güzel olursa pikniğe gideceğiz." },
        { id: "B", text: "Kitabı okudum ve arkadaşıma verdim." },
        { id: "C", text: "Akşam olunca herkes evine döndü." },
        { id: "D", text: "Bugün okula erken geldim." }
      ],
      correctAnswer: "D",
      explanation: "Basit cümle, içinde tek yüklem bulunan cümledir. 'Bugün okula erken geldim.' cümlesinde sadece 'geldim' yüklemi vardır.",
      difficulty: "kolay"
    },
    {
      id: "tur_8_c_002",
      text: "Aşağıdaki cümlelerin hangisi özne-yüklem ilişkisine göre kurallı (düz) cümledir?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "Geldi bize dün akşam misafirler." },
        { id: "B", text: "Kitapları masaya koydu öğretmen." },
        { id: "C", text: "Öğrenciler sınavda başarılı oldu." },
        { id: "D", text: "Gitti bütün param." }
      ],
      correctAnswer: "C",
      explanation: "Kurallı (düz) cümlede özne başta, yüklem sonda bulunur. 'Öğrenciler sınavda başarılı oldu.' cümlesinde özne (öğrenciler) başta, yüklem (başarılı oldu) sondadır.",
      difficulty: "orta"
    }
  ],
  
  // ==================== LİSE ====================
  
  // -------------------- 9. SINIF --------------------
  
  // -------------------- 10. SINIF --------------------
  
  // 10. Sınıf Fizik - Elektrik konuları
  "10_sinif_fizik_elektrik": [
    {
      id: "fiz_10_e_001",
      text: "Elektrik akımının birimi nedir?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "Volt (V)" },
        { id: "B", text: "Amper (A)" },
        { id: "C", text: "Ohm (Ω)" },
        { id: "D", text: "Watt (W)" }
      ],
      correctAnswer: "B",
      explanation: "Elektrik akımının birimi Amper (A)'dir. Volt (V) potansiyel farkın, Ohm (Ω) direncin, Watt (W) ise gücün birimidir.",
      difficulty: "kolay"
    },
    {
      id: "fiz_10_e_002",
      text: "Ohm Kanunu'nu ifade eden formül aşağıdakilerden hangisidir?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "I = V × R" },
        { id: "B", text: "V = I × R" },
        { id: "C", text: "R = V / I" },
        { id: "D", text: "P = I × V" }
      ],
      correctAnswer: "B",
      explanation: "Ohm Kanunu'na göre potansiyel fark (V), akım (I) ile direnç (R) çarpımına eşittir: V = I × R",
      difficulty: "orta"
    },
    {
      id: "fiz_10_e_003",
      text: "Aşağıdakilerden hangisi elektrik akımının manyetik etkisine dayanan bir cihazdır?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "Ampul" },
        { id: "B", text: "Elektrik motoru" },
        { id: "C", text: "Direnç" },
        { id: "D", text: "Kondansatör" }
      ],
      correctAnswer: "B",
      explanation: "Elektrik motoru, elektrik akımının manyetik etkisinden yararlanarak çalışır. Akım geçen bobinler manyetik alan oluşturur ve bu alan motorun dönmesini sağlar.",
      difficulty: "orta"
    },
    {
      id: "fiz_10_e_004",
      text: "Elektrik devrelerinde dirençlerin seri bağlanması ile ilgili aşağıdaki ifadelerden hangisi doğrudur?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "Toplam direnç, dirençlerin toplamına eşittir." },
        { id: "B", text: "Tüm dirençlerden aynı gerilim geçer." },
        { id: "C", text: "Toplam direnç, dirençlerin çarpımına eşittir." },
        { id: "D", text: "Dirençlerin üzerinden farklı akımlar geçer." }
      ],
      correctAnswer: "A",
      explanation: "Seri bağlı dirençlerde toplam direnç, dirençlerin toplamına eşittir: Rtoplam = R1 + R2 + R3 + ...",
      difficulty: "orta"
    },
    {
      id: "fiz_10_e_005",
      text: "Elektrik devrelerinde dirençlerin paralel bağlanması ile ilgili aşağıdaki ifadelerden hangisi doğrudur?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "Toplam direnç her zaman en küçük dirençten daha büyüktür." },
        { id: "B", text: "Tüm dirençlerden aynı akım geçer." },
        { id: "C", text: "Toplam direnç her zaman en küçük dirençten daha küçüktür." },
        { id: "D", text: "Dirençlerin üzerindeki gerilimler farklıdır." }
      ],
      correctAnswer: "C",
      explanation: "Paralel bağlı dirençlerde toplam direnç her zaman en küçük dirençten daha küçüktür. Paralel bağlantıda 1/Rtoplam = 1/R1 + 1/R2 + 1/R3 + ...",
      difficulty: "orta"
    },
    {
      id: "fiz_10_e_006",
      text: "Bir iletkenin direnci hangi faktörlere bağlıdır?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "Sadece iletkenin uzunluğuna" },
        { id: "B", text: "Sadece iletkenin kesit alanına" },
        { id: "C", text: "İletkenin uzunluğu, kesit alanı ve özdirencine" },
        { id: "D", text: "Sadece iletkenin yapıldığı maddeye" }
      ],
      correctAnswer: "C",
      explanation: "Bir iletkenin direnci, iletkenin uzunluğu ile doğru orantılı, kesit alanı ile ters orantılıdır ve iletkenin yapıldığı maddenin özdirencine bağlıdır: R = ρ × L / A",
      difficulty: "orta"
    },
    {
      id: "fiz_10_e_007",
      text: "Elektrik devresinde sigortanın görevi nedir?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "Elektrik akımını ölçmek" },
        { id: "B", text: "Devredeki gerilimi yükseltmek" },
        { id: "C", text: "Aşırı akım durumunda devreyi korumak" },
        { id: "D", text: "Elektrik enerjisini depolamak" }
      ],
      correctAnswer: "C",
      explanation: "Sigorta, elektrik devresinde aşırı akım durumunda devreyi keserek elektrikli cihazları ve tesisatları korur.",
      difficulty: "kolay"
    },
    {
      id: "fiz_10_e_008",
      text: "Bir elektrik devresinde güç hesabı için aşağıdaki formüllerden hangisi kullanılır?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "P = V / I" },
        { id: "B", text: "P = V × I" },
        { id: "C", text: "P = I / V" },
        { id: "D", text: "P = V / R" }
      ],
      correctAnswer: "B",
      explanation: "Elektrik devresinde güç, gerilim ile akımın çarpımına eşittir: P = V × I",
      difficulty: "orta"
    },
    {
      id: "fiz_10_e_009",
      text: "Elektrik enerjisinin birimi aşağıdakilerden hangisidir?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "Watt (W)" },
        { id: "B", text: "Joule (J)" },
        { id: "C", text: "Volt (V)" },
        { id: "D", text: "Amper (A)" }
      ],
      correctAnswer: "B",
      explanation: "Elektrik enerjisinin SI birimi Joule (J)'dür. Watt (W) güç birimi, Volt (V) gerilim birimi, Amper (A) ise akım birimidir.",
      difficulty: "kolay"
    },
    {
      id: "fiz_10_e_010",
      text: "Bir elektrik devresinde eşdeğer direnç 6 Ω'dur. Bu devreye paralel olarak 3 Ω'luk bir direnç bağlanırsa, yeni eşdeğer direnç kaç Ω olur?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "9 Ω" },
        { id: "B", text: "4,5 Ω" },
        { id: "C", text: "3 Ω" },
        { id: "D", text: "2 Ω" }
      ],
      correctAnswer: "D",
      explanation: "Paralel bağlı dirençlerde 1/Rtoplam = 1/R1 + 1/R2 formülü kullanılır. 1/Rtoplam = 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2, dolayısıyla Rtoplam = 2 Ω olur.",
      difficulty: "zor"
    }
  ],
  
  // 10. Sınıf Fizik - Manyetizma konuları
  "10_sinif_fizik_manyetizma": [
    {
      id: "fiz_10_m_001",
      text: "Manyetik alan çizgileri ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "Manyetik alan çizgileri N kutbundan çıkıp S kutbuna girer." },
        { id: "B", text: "Manyetik alan çizgileri birbirini kesmez." },
        { id: "C", text: "Manyetik alan çizgileri kapalı eğrilerdir." },
        { id: "D", text: "Manyetik alan çizgileri her zaman düz çizgiler şeklindedir." }
      ],
      correctAnswer: "D",
      explanation: "Manyetik alan çizgileri düz çizgiler değil, kapalı eğriler şeklindedir. N kutbundan çıkıp S kutbuna girerler ve birbirlerini kesmezler."
    },
    {
      id: "fiz_10_m_002",
      text: "Bir iletken telden akım geçtiğinde oluşan manyetik alanın yönü hangi kural ile bulunur?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "Sol el kuralı" },
        { id: "B", text: "Sağ el kuralı" },
        { id: "C", text: "Fleming'in sol el kuralı" },
        { id: "D", text: "Fleming'in sağ el kuralı" }
      ],
      correctAnswer: "B",
      explanation: "Bir iletken telden geçen akımın oluşturduğu manyetik alanın yönü sağ el kuralı ile bulunur. Sağ elin başparmağı akım yönünü gösterecek şekilde teli kavradığımızda, diğer parmaklar manyetik alan çizgilerinin yönünü gösterir."
    },
    {
      id: "fiz_10_m_003",
      text: "Aşağıdakilerden hangisi elektromanyetik indüksiyon olayını açıklar?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "Manyetik alandaki bir iletken telden akım geçmesi" },
        { id: "B", text: "Bir iletkenden geçen akımın manyetik alan oluşturması" },
        { id: "C", text: "Değişken manyetik alanda bulunan kapalı bir iletken devrede elektromotor kuvvet indüklenmesi" },
        { id: "D", text: "İki mıknatısın birbirini çekmesi veya itmesi" }
      ],
      correctAnswer: "C",
      explanation: "Elektromanyetik indüksiyon, değişken manyetik alanda bulunan kapalı bir iletken devrede elektromotor kuvvet (emk) indüklenmesi olayıdır."
    },
    {
      id: "fiz_10_m_004",
      text: "Transformatörlerin çalışma prensibi aşağıdaki olaylardan hangisine dayanır?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "Elektromanyetik indüksiyon" },
        { id: "B", text: "Elektrostatik indüksiyon" },
        { id: "C", text: "Manyetik rezonans" },
        { id: "D", text: "Elektroliz" }
      ],
      correctAnswer: "A",
      explanation: "Transformatörler, elektromanyetik indüksiyon prensibine göre çalışır. Primer bobinden geçen alternatif akım, demir çekirdekte değişken manyetik alan oluşturur ve bu alan sekonder bobinde emk indükler."
    },
    {
      id: "fiz_10_m_005",
      text: "Bir bobinden geçen akım değiştiğinde, bobinde indüklenen emk'nin yönü hangi kurala göre belirlenir?",
      type: "çoktan_seçmeli",
      options: [
        { id: "A", text: "Ohm Kanunu" },
        { id: "B", text: "Lenz Kanunu" },
        { id: "C", text: "Coulomb Kanunu" },
        { id: "D", text: "Amper Kanunu" }
      ],
      correctAnswer: "B",
      explanation: "Lenz Kanunu'na göre, indüklenen emk'nin yönü, indüksiyona neden olan manyetik akı değişimine karşı koyacak şekildedir."
    }
  ],
  
  // Diğer konular ve seviyeler buraya eklenebilir
};

export default turkceVeriTabani;
