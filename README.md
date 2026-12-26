# Brick Breaker AI

Tek dosya, sıfır bağımlılık — tarayıcıda aç, oyna. İstersen kendi video ve müziğini arka plana koy. Lanetler, boss'lar, 30 bölüm, 8 dünyalık kampanya, günlük meydan okuma, bölüm seçimi, bölüm editörü ve koşu özeti dahil.

## Çalıştırma

```
xdg-open /run/media/albas/albas/brickbreakerai/index.html
```

**Uygulama olarak yükleme:** oyun bir web adresinden (ör. GitHub Pages) açılınca ana ekrana yüklenebilir ve bir kez açıldıktan sonra internetsiz de çalışır. Tarayıcı izin verince ⚙️ Ayarlar'ın başında "📲 Uygulama olarak yükle" düğmesi çıkar; iPhone'da Paylaş → Ana Ekrana Ekle. İnternet varken hep en yeni sürüm açılır. Bunun için `sw.js`, `manifest.webmanifest` ve `icon-*.png` dosyaları `index.html` ile aynı klasörde durmalıdır; `index.html` tek başına diskten açılınca da eksiksiz oynanır.

**Açılış ekranı:** dosya inerken (yavaş ağda birkaç saniye) oyunun adı ve seken bir top görünür; düğmeler oyun hazır olunca çıkar. Tarayıcı çok eskiyse ya da JavaScript kapalıysa boş ekran yerine ne yapılacağı yazar.

**Tarayıcılar:** Chrome, Firefox (162) ve WebKit (2.52, Safari'nin motor ailesi) ile denendi: 30 bölüm, bütün modlar ve paneller üçünde de çalışır; Chrome ile Firefox çevrim içi maçta birbirine bağlanır. WebKit masaüstü derlemesiyle denendi, gerçek iPhone/Safari ile denenmedi.

**Başka bir siteye gömme:** oyun `<iframe>` içinde de çalışır; oynarken çerçevenin tamamını kaplar, duraklatınca düğmeler geri gelir. Tam ekran düğmesi ancak çerçevede `allow="fullscreen"` varsa görünür; oyun kolu için `gamepad`, ekranın açık kalması için `screen-wake-lock` izni gerekir. Tarayıcı ya da site kayıt, ses veya oyun kolu erişimini kapatmışsa oyun yine açılır, yalnızca o özellik çalışmaz (kayıt yoksa ilerlemenin saklanmadığı söylenir).

**Kod kopyalama:** tema, bölüm, hayalet, haftalık sonuç ve davet kodları tek yoldan (`toClipboard`) kopyalanır: pano izni yoksa eski yöntem denenir, o da olmazsa kodun kutudan kopyalanması söylenir.

Bu dosya, modüllere ayrılmış proje sürümünden derlenir: `/run/media/albas/albas/brickbreaker-web` (kaynak kod, testler, uygulama olarak kurulabilen sürüm). Ayrıntılar en altta.

## Kontroller

- **Fare / dokunma** veya **← → / A D**: raket hareketi. Oynarken fare oku oyun alanında gizlenir; durunca, pakt kartları ya da panel açıkken geri gelir. Oyun akarken yandaki düğmeler solar, üstlerine gelince açılır
- **Boşluk / tıklama / dokunma**: topu fırlat (YAPIŞ kapsülünde yakalanan topu bırak); menü, duraklatma ve oyun sonu ekranlarında ilerlet. Fare oyun alanının dışına kaçmış olsa da tıklama topu fırlatır, yanlışlıkla üstüne gelinen düğmeye basmaz; servis beklerken imleç bir düğmenin üstünde durursa düğme çalışır
- **🎯 Servis nişanı:** top raketteyken noktalı bir çizgi sağa sola salınır ve topun gideceği yolu, çarpacağı yeri gösterir; fırlattığın anda nereyi gösteriyorsa top oraya gider. Salınım dike yakın başlar (17°), 2,5 sn'de 43°'ye açılır: nişan almadan hemen basanın topu dik çıkar. Dokunmatikte parmağını basıp raketi sürükleyerek yerini seçersin, **parmağını kaldırınca** top fırlar; kısa dokunuş hemen fırlatır. İki kişilikte servis atanın parmağı bekler, öbür oyuncunun yalnız kısa dokunuşu fırlatır. Kapışmada sayım bitince top kendiliğinden, dike yakın çıkar
- **P / Esc**: duraklat (sekme değişince otomatik duraklar); top havadayken dönünce 1,5 sn'lik 3-2-1 sayılır, bu sırada raketi fare ya da parmakla yerine götürebilirsin; bir panel açıksa **Esc** paneli kapatır (panelin içinden açılmışsa bir öncekine döner)
- **Oyun sonu:** “Tekrar oyna” (boşluk / kolda A) aynı modu yeniden başlatır: klasik, hayatta kalma, haftalık, şarkı, editör, pratik ve kampanyada kaldığın bölüm, botlu ve dereceli kapışma. “Ana menü” **M** / kolda B. Günlük meydan okumada “Tekrar oyna” yoktur; çevrim içi maçta oda sahibine **🔁 Rövanş** çıkar, misafirler bağlı kaldıkça yeni maça kendiliğinden katılır. **📤** (klavyede **S**) skorunu yazı ve **skor kartı resmi** olarak paylaşır (temanın renklerinde 1080×1080: mod, skor, rekor, en iyi combo, süre, tuğla): telefonda paylaşım menüsü açılır, bilgisayarda ikisi birden panoya kopyalanır; sohbete yapıştırınca resim, yazı alanında metin çıkar. Editör bölümünde bağlantı kaybolmasın diye yalnız yazı gider. Üst üste iki klasik oyun ilk iki bölümünde ya da üç oyun yeni kontrol noktası açmadan biterse kart bir alt zorluğu önerir: **🌱 Zor mu geldi? Kolay modu dene** (Kolay’daysan Sakin). Kolay aynı kontrol noktasından, Sakin takıldığın bölümden başlar; menüye dönmek ya da oyunu bitirmek sayılmaz. Koşu bir kontrol noktasını geçtiyse kartta **🚩 N. bölümden başla** düğmesi çıkar.
- **⏸ düğmesi (dokunmatik):** üstte, kalplerin solunda. Bir parmak raketi sürüklerken öbür parmakla da basılır. Duraklatma kartından **M** / “Ana menü” ile çıkılır; kayıtlı klasik koşu menüde “Devam et” olarak bekler. Kaydı olmayan koşularda düğme “Oyunu bitir” olur: skor yazılır, özet gösterilir.
- **Geri tuşu (telefon):** açık paneli kapatır (panelin içinden açılmışsa bir öncekine döner), oyunu duraklatır, duraklatılmışken kayıtlı koşudan menüye döner; sayfadan yalnızca menüdeyken çıkar.
- **Uzun saha (dik telefon ve tablet):** oynarken oyun alanı 4:3 kalmaz, ekranı dolduracak kadar uzar (800×600 yerine en çok 800×1000); altında parmak için boşluk kalır. Tuğlalar, piksel duvar, boss, duvar bölgeleri ve lanetler orantılı yerleşir. Zorluk kısa sahadakiyle aynı tutulur: top en çok %35 hızlanır, kapsül ve mermiler uzun yolu aynı sürede alır, boss'un canı %30 (kampanyada %40) azalır. Oyun ortasında telefon döndürülünce oyun duraklar, saha yeni boya uyar ve kaldığın yerden sürer. Kapışmada da böyledir; çevrim içi maçta herkes aynı boy sahada yarışır: oyuncuların hepsi dik telefondaysa en kısa ekrana sığan uzun saha, biri bilgisayarda ya da yan tutulan telefondaysa 4:3.
- **Telefonda oyun görünümü:** oynarken alttaki çubuklar gizlenir; tuvalin dışındaki boşluktan da raket sürüklenir, parmak raketi örtmez. Telefon yan tutulunca oyun alanı ekranın tüm yüksekliğini kaplar; menüde, pakt seçiminde ve oyun sonunda düğmeler altına değil yanına geçer. Çubuklar duraklatınca geri gelir. Süren kapsül etkileri, görev, paktlar, top sayısı, tuğla tanıtımı, uçan puanlar ve küp yazıları küçük tuvalde büyür (en küçük yazı ~10–11 piksel); görev, paktlar ve top sayısı raketin altındaki tek satırı paylaşır, üst üste binmez. Bildirimler (tablette de) oyun alanının dışındaki boşlukta, yan tutuşta kapışırken bölüm rozetinin yanında ya da üstünde durur; ⏸, kalpler ve kapışma saati açık kalır. Kapışmada rakip kartları dik tutuşta oyun alanının üstünde iki sütun (tablette dört) durur, alttaki boşluk parmağa kalır; dörtten çok oyuncuda her kart tek satıra iner. Panellerdeki düğmeler ve editör ızgarası dokunmatikte parmak boyuna büyür. Düşen kapsül ve küpler küçük tuvalde büyür (dik telefonda 1,8 katı), yazıları okunur; yakalama alanı da onlarla büyür.
- **Klavye düzeni:** Kiril, Yunan, Arap, İbrani, Hint ve Kore düzenlerinde harf tuşları yerlerine göre çalışır (A/D, P, M, N, T, R, F, S); düzen değiştirmek gerekmez.
- **N** (menüde): yarım koşu dururken yeni oyun başlatır (oyun kolunda **X**)
- **Oklar** (menüde ve açık panelde): düğmeler arasında gezer; **Enter** ya da boşluk seçiliyi basar, panel kapanınca seçim onu açan karta döner. Menüde hiçbir düğme seçili değilken **← →** 🚩 kontrol noktasını seçer, **Enter** ve boşluk oynatır
- **Pencereye uyan boy:** oyun alanı pencere büyüdükçe 1200×900'e kadar büyür ve keskin kalır. Bilgisayarda pencere genişse (en az 1012 piksel ya da 4:3) araç çubuğu, pakt kartları ve rakipler oyunun sağındaki sütunda durur, oyun da pencerenin tüm yüksekliğini kullanır: 1366×768 dizüstünde tarayıcı çubuklarıyla 801, Full HD ekranda 1200 piksel genişlik. Dar pencerede ve tablette çubuklar altta kalır, kapışmada rakipler oyunun altına yan yana dizilir. Oynarken ↑ ↓, Page Up/Down ve fare tekerleği sayfayı kaydırmaz.
- **T**: sıradaki tema · **R**: sonsuz rastgele tema · **F**: tam ekran (🖥️ düğmesi de). Oynarken tuval ekranı kaplar; pakt kartları, Son Top Bahsi, paneller ve rakip ekranları tam ekranda da görünür, durunca çubuklar gelir. **Esc** tam ekrandan çıkarken oyunu duraklatır. iPhone sayfaları tam ekran yapamaz: düğme “Ana Ekrana Ekle” yolunu gösterir
- **Ekran açık kalır:** oynarken cihaz ekranı karartmaz (tarayıcı destekliyorsa, https ile açılınca). Menüde, duraklatınca, oyun sonunda ya da top 2 dakika fırlatılmadan beklerse ekran yine normal uyur.
- **A / D** (👥 İki kişilik): soldaki raket, **W** yapışan topunu bırakır; sağdaki raket ← → ya da fareyle oynar, **↑** ya da tıklama topunu bırakır
- **🎮 Oyun kolu:** sol çubuk / yön tuşları raket · **A** fırlat ve ilerle · **Start** duraklat · **B** açık paneli kapat, duraklatılmışken çık. Pakt kartlarında **X / Y / B** = 1. / 2. / 3. kart; Son Top Bahsi'nde **A** devam, **B** bitir. Menüde çubuk ya da yön tuşlarıyla yukarı-aşağı bütün kart ve düğmeler gezilir (**A** seç, **B** bırak, **X** yeni oyun, **Start** oyna). Menüde, duraklatınca ve oyun sonunda **Y** düğme çubuğuna geçer: yönle gez, **A** ile bas, **B** ile geri dön; ayarlar, kampanya ve bölüm seçimi böyle açılır (dil listesi, dosya, yazı ve renk alanları hariç). Panelde **LB / RB** önceki ve sonraki sekmeye geçer. Oynarken kolun bağlantısı koparsa oyun duraklar. Birden çok kol bağlıysa en son basılan kol geçerlidir.
- **Araç çubuğu** (geniş pencerede oyunun sağında, dar pencerede altında): 🔊 sesler · 🎨 tema · 🎲 rastgele tema · 🖌️ tema stüdyosu · 🎯 meydan · ⚔ rekabet · ✏️ editör · 🏅 kariyer · ⚙️ ayarlar · 🖥️ tam ekran. Paneller ekranın ortasında açılır, aynı anda tek panel açık kalır; ✕, Esc ya da dışarı tıklamak kapatır, panel açıkken oyun arkada duraklar. Panelin içinden açılan panel (⚙️ Ayarlar → ❓ Nasıl oynanır, 🏅 Kariyer → 📖 Koleksiyon, 🎯 Meydan → 🗺️ Kampanya) kapanınca aynı sekmede, kaydırdığın yerde bir önceki panele dönersin.
- **Sekmeler:** uzun paneller sekmelere bölünür; başlık ve sekmeler yerinde durur, yalnız açık sekme kayar, son baktığın sekme sayfa kapanana kadar hatırlanır. Oklarla sekmelerin üstünde **← →**, oyun kolunda her yerden **LB / RB** sekme değiştirir. ⚙️ Ayarlar: 🎮 Oyun · 🔊 Ses · 👁️ Ekran · 🎨 Görünüm. 🎯 Meydan: ☀️ Bugün · 🎮 Modlar · 🧱 Bölümler · 🎵 Şarkı · 👻 Hayalet. ⚔ Rekabet: ⚔️ Kapışma · 🌐 Arkadaşlar · 🏆 Liderlik tablosu. 🏅 Kariyer: 📊 İstatistikler · 🏆 Başarımlar · 💾 Yedek. 🖌️ Tema stüdyosu: 🎨 Temalar · ✏️ Düzenle. ✏️ Editör: ✏️ Düzenle · 👹 Boss · 📁 Bölümler. 📖 Koleksiyon: lanet, tuğla, boss ve kapsül kartları.
- **❓ Nasıl oynanır:** nişan alma, falso, combo, duvar şeritleri, kapsüller, lanetler, piksel duvarlar, ödül turu, dükkân ve Sakin kısa kartlarda, 14 tuğla türü de sahadaki görünüşüyle anlatılır; bilgisayarda klavye ve oyun kolu tuşları da yazar. Yarım koşu yokken menüdeki düğmeyle, her zaman ⚙️ Ayarlar'ın başındaki düğmeyle açılır.
- **🎥 / V**: oynayışını sesiyle (arka plan müziği ve videosu dahil) çeker; ⏹ ya da yine **V** ile bitirince video cihazına iner (960×720, uzun sahada dikey: telefonda 720×900; 30 kare/sn; tarayıcı destekliyorsa MP4, yoksa WebM). Hiçbir yere yüklenmez. Duraklatınca ve panel açıkken çekim de durur, en çok 10 dakika sürer. Çekim sırasında tuvalin çevresi kırmızıdır (videoda görünmez). Telefonda düğme menüde ve duraklatınca görünür. Telefonda bitirince video önce izlenir, sonra **📤 Paylaş** / **💾 İndir** / **🗑 Sil** ile karar verilir (panel başka yoldan kapanırsa kaybolmaz, iner). Desteklemeyen tarayıcıda düğme gizlenir.
- **⚙️ Ayarlar** (dört sekme; her açıklama anlattığı ayarın hemen altında durur): efekt ses seviyesi, raket sesi, ekran sarsıntısı (Açık/Azaltılmış/Kapalı — `prefers-reduced-motion` açıksa varsayılan Azaltılmış), **mod** (Sakin / Kolay / Orta / Zor; yalnızca yeni oyunda uygulanır — menü ekranındaki haplardan da seçilir, ayrıntısı *Bölümler* başlığında), lanet yoğunluğu, **Lanet Paktı**, **Dramaturg**, **Hayalet koşu**, HP noktacıkları (tuğlada kalan can noktası; WCAG göreli parlaklığına göre temaya kontrastlı renk). Tümü kalıcı.

## Mekanikler

- **Raket fiziği:** ortaya yakın vuruş topu dik yukarı, uçlara yakın vuruş 60°'ye kadar eğik gönderir. Bölüm hızı 340 px/sn'den başlar, her bölümde %5.5 artar (en çok 640). Her raket vuruşunda top %1.5 hızlanır (bölüm hızının 1.3 katına kadar), can/bölüm başına sıfırlanır.
- **Tünelleme yok:** hızlı top, yarıçapından küçük alt adımlara bölünür.
- **Her ekranda akıcı:** fizik adımları ekranın karesine eşit bölünür (`eachStep`, adım 4–12 ms). 60, 75, 90, 120, 144 ve 240 Hz'de top her karede eşit yol alır; ağır çekim ve yavaş oyun hızı da takılmaz. Oyunun hızı, zorluğu ve topun izi ekrana göre değişmez.
- **Falso:** raket hareket ederken vurursan top raketin hızı kadar falso alır ve kavis çizerek uçar (topun üstünde dönen çizgi). Falsolu top duvara/tavana çarpınca sekme açısı falsoya göre sapar (aynı vuruş 25°–65° arası çıkabilir), falso tersine döner ve zayıflar.
- **SMASH:** raketin en ucuyla (%20) vuruş topa geçici hız patlaması verir.
- **Duvar bölgeleri:** yan duvarlarda parlayan şeritler, bölüm ilerledikçe çoğalır (bölüm numarasıyla tohumlanır, her oynayışta aynı): **tampon** (pembe, oklu: pinball gibi fırlatır, ×1.6 hız + rastgele sapma) · **falso** (yeşil: topa sert kavis verir) · **portal** (mor, 3. bölümden itibaren: soldan giren top sağ duvardaki eşinden aynı yönde çıkar).
- **Yatay sekme koruması:** top hiçbir zaman yataya 16°'den fazla yaklaşmaz, duvarlar arasında sonsuza dek sekmez.
- **Kurtarma:** top 9 sn boyunca ne rakete ne kırılabilir bir şeye değerse (çelik cebe hapsolmuşsa) engellerin içinden süzülüp rakete döner.
- **Son Darbe:** klasik bölümlerde en çok 6 tuğla kalmışsa ve 8 sn hiçbirine değilmediyse yıldırım birini tek vuruşta kırar (3 canlı olsa da). 36 sn hiçbir şeye değilmediyse kalanlar kapalı sayılır: sayıları kaç olursa olsun, boss dahil, yıldırım çalışır (editör bölümleri kilitlenmesin). Yıldırım önce şifacıyı kırar. Top tuğlalara değdiği halde 30 sn hiçbiri kırılmadıysa da (boss ve piksel duvar dışındaki bütün bölümlerde) bir tuğlayı kırar, sürerse 12 sn'de bir yineler: iyileşen ve güçlenen tuğlalar bölümü uzatıp duramaz.
- **Yardım kapsülü:** klasik bölümlerde 18 sn hiçbir tuğlaya değilmediyse ateş ya da lazer kapsülü düşer.
- **Küp hediyesi:** piksel duvarlarda en çok 2 topla 18 sn küp düşmezse duvardaki +3 (yoksa ×3) küpü kendiliğinden düşer; can gidince yeni toptan 3 sn sonra düşer. İçeri zor girilen CORE/BREAK, Tünel Fırtınası, CR7 Koridoru, Mikro Duvar, H Duvarı, Ejder Arenası ve Labirent'te ilki 4 sn'de, sonra 9 sn'de bir (en çok 4 topla) düşer ve top yavaş uçar (Koridor ve Mikro'da %25, Tünel ve Labirent'te %20, ötekilerde %8–10). Hiçbir küp ya da top işe yaramıyor ve 12 sn tek piksel kırılmıyorsa (toplar boşalmış çelik tünellerde sekiyorsa) yıldırım kalan en alttaki parçayı 40 px yarıçapla patlatır, sürerse 6 sn'de bir yineler.
- **Final zinciri:** piksel duvarın son %3'ü kendiliğinden tutuşur; kırıntıları dağınık kalanlarda daha erken: Mikro Duvar %30, CORE/BREAK, Tünel Fırtınası, Koridor, Ejder Arenası ve Labirent %20, H Duvarı %12, Adalar Duvarı %10.
- **Tuğla türleri:** 1–3 vuruş (mavi/sarı/kırmızı; hasar aldıkça renk yumuşar, çatlaklar ve kenar parçaları belirir), **X** kırılmaz, **E** patlayıcı (zincirlenir), **Z** elektrik (yakın 3 tuğlaya yıldırım), **$** altın (×10 puan + kesin iyi kapsül), **+** çoğaltan (yeni top).
- **Yeni nesil tuğlalar:** **H** yenilenen (yarım kalırsa canını geri kazanır), **A** kalkanlı (topu 4 vuruşta aşındırır; ateş/lazer hemen söker), **T** ikiz (biri kırılınca eşi de dağılır), **I** buz (komşularını dondurur, ateşte erir), **V** virüs (komşularını güçlendirir), **S** şifacı (boss'u ve komşuları onarır). Günlük/haftalık koşularda bölümler tohumdan **simetrik yordamsal duvarlar** olarak üretilir; yeni **Düşen Duvar** laneti duvarı adım adım indirir, müzik vuruşuna denk kırışlar **RİTİM!** bonusu verir.
- **Cila:** çapraz belirme dalgası, eğilen/squash yapan raket, fırlatma hedef halkası, zeminli duyurular, bölüm sonu ve yeni rekor konfetisi, can kaybı vinyeti, oyun sonunda yukarı sayan skor, nabız atan menü başlığı.
- **Combo:** rakete dokunmadan üst üste kırılan her tuğla çarpanı büyütür (x8) ve kırılma sesi perde perde incelir. Rakete değince, can kaybında ve yeni bölümde sıfırlanır. Skor = 10 × dayanıklılık × çarpan. Uçan “+N” yazıları (tuğla, boss, UFO, görev, küp) skora gerçekten eklenen puanı gösterir: pakt, zorluk, mod ve oyun hızı çarpanı içindedir. 5/8/15/20/30 combo'da ekranda dev yazı çıkar.
- **ÇILGIN MOD:** 10 combo'da 6 sn boyunca tüm toplar ateş topu olur, puanlar ×2, tahta gökkuşağına döner.
- **İki sekme:** oyun birden çok sekmede açıksa kariyer, kampanya, koleksiyon, rekorlar, süreler, temalar, ayarlar ve günlük/haftalık kayıtlar sekmeler arasında anında eşitlenir; eski sekme yeni ilerlemeyi ezmez.
- **Yarım kalan koşu:** klasik koşu 2. bölümden itibaren her bölüm başında bu cihaza kaydedilir (`bb_run`). Menüdeki **Devam et** o bölümün başından, aynı skor, can ve paktlarla sürdürür. Kaybedilen can kayda hemen işlenir; oyun bitince ya da yeni bir klasik koşuda top fırlatılınca kayıt silinir; sürdürülmeyen koşunun skoru yine liderlik tablosuna girer.
- **🚩 Kontrol noktaları:** klasik oyunda 6, 11, 16, 21 ve 26. bölüme bir kez ulaşan oyuncu yeni oyuna oradan başlayabilir. Menüdeki haplardan seçilir (sıradaki kilitli nokta 🔒 ile görünür), seçim hatırlanır (`bb_start`). Skor sıfırdan başlar; her nokta, atlanan bölümlerin can ödülü yerine bir can ekler (Orta'da 6 → 4 can, 26 → 8 can; en çok 9). İleri bölümler çok puan verdiği için bu koşuların rekoru ve liderlik tablosu ayrıdır, hayaleti kaydedilmez. Öteki modlar hep kendi başından başlar.
- **💰 Ödül turu:** her 5. bölüm bitince (5, 10, 15…), kampanyada her dünyanın boss'undan sonra, sıradaki bölümden önce 12–18 sn'lik bir ara gelir. Top yoktur, can gitmez: yağan altınlar raketle toplanır. Çubuk yarıya gelince sıradaki bölüme **KALKAN×3** ile girilir, %85'te **+1 can** gelir (canın doluysa +1000 puan). 💎 elmas 3 altın sayılır; 💣 bombaya değen raket kısa süre sersemler. Altınlar raketin klavyeyle de yetişeceği hızda bir yol izler, bombalar o yola düşmez: hepsini toplamak her zorlukta mümkündür (+1000 puan ve başarım). Ardışık altınlarda ses perde perde yükselir. Sakin'de bomba yoktur, ödül puandır; iki kişilikte altınlar iki rakete paylaşılır. Günlük, haftalık, hayatta kalma, boss koşusu, pratik, şarkı ve kapışmada bu ara yoktur. Süresi hayalet yarışına sayılmaz.
- **💰 Altın kesesi ve dükkân:** kazanılan altın bu cihazda birikir (`bb_purse`) ve dükkânda yeni top, iz, raket ve tuğla görünümü alır. Görünümler oyunu kolaylaştırmaz. Kaynaklar: ödül turundaki altın 1, elmas 3 · altın tuğla 3 · UFO 3 · dramaturg görevi 5 · yeni kampanya yıldızı 5 · boss 10 · piksel duvar 10 · günlük koşu 20 · günün görevleri 10, 15 ve 20. 30 bölümlük bir koşu 400 altın kadar getirir, ilk görünüm yaklaşık ilk 5 bölümde alınır. Yapay zekâ izlerken, bölüm pratiğinde ve editör bölümünde altın verilmez. Bölüm sonu kartı o bölümde kazanılan puanı ve altını, oyun sonu kartı koşunun altınını yazar. İlk altından sonra menüde **💰 düğmesi** çıkar (alınabilecek bir şey varsa üstünde sarı nokta), dükkân ⚙️ Ayarlar → Görünüm'den de açılır. Satın alma iki basıştır (fiyat → “Satın al?”), alınan görünüm hemen takılır; takılı olana yine basmak varsayılana döndürür.
- **Bölümler:** 30 bölüm (aşağıdaki *Bölümler* başlığında). Sonrası yeni tur: 31. bölümden itibaren tuğla bölümlerinin duvarı değişir (sıradan tuğlaların bir kısmı simetrik çiftler halinde özel türe döner, her turda daha çok; 2., 4., … turlarda duvar ters de döner), piksel duvarlar renk değiştirir (mor, nane, gül, limon) ve çoğunun altında siluet düşmanlar gezer, boss canı her turda +%50. Bir turun duvarı herkeste ve her oynayışta aynıdır. Top hızı bölüm başına +%5,5 artar, bir üst sınırı vardır.
- **Boss:** *Tuğla Kral* (40 can) ve *Demir İmparator* (60 can). Sağa sola gezer, gözleriyle topu izler, rakete nişanlı mermi atar (değerse raket 2.5 sn sersemler ve küçülür; ardından camgöbeği çerçeve onu 2 sn korur, sersemlik üst üste binmez). Canı yarıya inince öfkelenir: hızlanır, üçlü yelpaze atar, 6–7 sn'de bir altına en çok 4 yeni tuğla diker. Her 6 isabette iyi kapsül düşürür. Ölünce ağır çekim patlama + 5000 puan.
- **Güç kapsülleri** (tuğla kırılınca %16 ihtimal): **BOMBA** anında rastgele bir hedefin çevresini patlatır (piksel duvarda 52 px yarıçaplı bir daire; tuğla kalmadıysa boss'a 4 hasar; kırdığı tuğlalardan da kapsül düşer) · **GENİŞ** raket 10 sn · **ÇOKLU** her toptan 2 kopya (en çok 8 top) · **YAVAŞ** 8 sn · **ATEŞ** 6 sn top kırılabilir tuğlaları sekmeden deler · **LAZER** 8 sn raketten otomatik lazer (boss mermilerini de vurur) · **YAPIŞ** 10 sn top rakete yapışır; noktalı çizgi gideceği yolu ve çarpacağı yeri gösterir, raketi kaydırıp nişan al, tıkla bırak (2.5 sn sonra kendisi kalkar) · **DEV** 10 sn kocaman top, 2 hasar (piksel duvarda vuruş başına 4 yerine 12 piksel) · **KALKAN** alt kenarda 3 kurtarış · **DELİK** 7 sn topları büken kara delik; rastgele bir tuğlanın hemen altında açılır, çok yaklaşan topu fırlatır, sonunda çöküp çevresindeki tuğlaları yutar · **+CAN** (en çok 9) · **KAOS?** rastgele herhangi biri. LAZER ve sönen DELİK piksel duvarları da kırar.
- **Kötü kapsüller** (kırmızı, kesikli çerçeve): **TERS** 6 sn kontroller ters · **MİNİ** 8 sn küçük raket · **HIZ** 6 sn top ×1.3 · **LANET** hemen bir lanet çağırır. Yakalamak cesaret ister: +250 puan.
- **Ağır çekim:** son tuğla kırılınca ve boss ölünce zaman yavaşlar, ekran hafif yakınlaşır; büyük patlamalarda an donması.
- **Efektler:** her isabette tuğla bir an parlar; kırılmada parçacık + dönen parçalar; kenar vuruşu/patlama/kayıp ekranı sarsar; top izi.
- **Rekor:** `localStorage` (`bb_highscore`), oyun sonunda "YENİ REKOR" işareti.
- **Yeni tuğla ve boss tanıtımı:** bölümde daha önce hiç kırmadığın özel bir tuğla varsa, top fırlatılmadan önce adı ve ne yaptığı yazar (en çok 3 tür, telefonda 2; bir kez kırınca bir daha çıkmaz). Henüz yenmediğin boss'un huyları da orada yazar: kalkanı nasıl düşer, ışından nasıl kaçılır, öfkelenince ne yapar; ilk boss'unda bir de mermileri. Günlük koşuda ve kapışmada çıkmaz.

## Bölümler (30)

- **1–11. bölümler:** harita bölümleri (satır = sıra, karakter = tuğla türü); 5. ve 10. bölüm boss, 11. bölüm *Siber Labirent*. Yeni nesil tuğlalar 2/6/9/11. bölümlerde gelir.
- **CORE/BREAK (12. bölüm):** koyu arka planda tam **3379 turuncu pikselden** dairesel çekirdek; x3 ve ↔ (geniş raket) küpleri çok denemede birikir; göbeğine kadar oyan top **zincir reaksiyonunu** başlatır. Temizleyince **ALL CLEAR!** + top saçılımı.
- **Tünel Fırtınası (13. bölüm):** aşağıda ayrıntılı.
- **CR7 Koridoru (14. bölüm):** tamı tamına mavi piksel duvar, ortada dar dikey koridor; top koridordan girip zinciri tutuşturur. Turuncu dar raket (%82), küpler: 🟡 +3 top · 🟢 → yörünge kılavuzu · 🟠 ▲ ateş topu. Sağ altta animasyonlu **CR7**: kutlama yapar, üzülünce yüzünü kapatır; kazanınca ⚽ SIUUU! toplar sahaya saçılır.
- **Mikro Duvar (15. bölüm):** üstteki kutuların küçük hali — 4 px hücreler (11.700+ minik tuğla) ve boşluklu çelik kaburgalar; alt bantta kaburgaların boşluğuna çıkan üç **baca** vardır, ▲ / +3 / ×3 küpleri ağızlarında durur. Bacaya giren top küpü düşürür ve içeride zincir tutuşturur. Kazanınca toplar sahaya saçılır. Kampanyada (3. dünya) kısa ve tek kaburgalı kolay hali çıkar.
- **Mozaik Duvar (16. bölüm):** dikdörtgenler 28 px'lik tek renk çinilere bölünür: kobalt, turkuaz, mercan, yeşil, altın; aralarında çelik ve boşluk. Top çini çini öğütür.
- **Adalar Duvarı (17. bölüm):** ~120 küçük ada (kumsal kenarlı, içi yeşil), her dördüncüsü çelik çekirdekli; top adalar arasında serbestçe dolaşır.
- **Şekil duvarları (18–26):** 4 piksellik minik hücrelerden kurulmuş tek bir resim; her birinin kendi renkleri vardır, sonraki turlarda turun renginin açıklı koyulu tonlarına döner. İçi boş biçimlerde top alttaki **kapıdan** (28 px) içeri girip duvarı içeriden öğütür: ⭕ Halka (gökkuşağı), ⭐ Yıldız (altın; içinde **★ küpü: +1 can**), 💧 Damla (su), 🔺 Üçgen (lav; kapı tabanda), ⬛ Dikdörtgen (mor çerçeve; kapı tabanda), ❤ Kalp (içinde **♥ küpü: +1 can**). Can doluysa bu iki küp 1000 puan verir. ⚡ Zikzak'ta kapı yoktur, top üç şeridin arasındaki 14 hücrelik kanallarda dolaşır. Hepsinde şeklin altında üç küp daha durur.
- **💥 Bomba (24. bölüm):** yan yana üç bomba sırayla patlatılır. Top fitile değince kıvılcım iki uca yürür, çelik boyuna varınca bomba ortasından dışa doğru patlar ve fitil sıradaki bombadan uzar; son bomba kalan kırıntıları da götürür. Gövdeleri toplarla oyarak da bitirilir.
- **🐍 Yılan (26. bölüm):** duvar yerinde durmaz, yılan sürünür. Başının yarısı kırılınca ön parçası yanar, geride yeni bir baş çıkar, yılan kısalır ve hızlanır. **Üçüncü başta** kuyruğuna kadar yanar.
- **Bölümün sırrı:** fırlatmadan önce raketin üstünde bir cümleyle yazar (tünel küpleri, fitil, yılanın başı, içerideki can küpü).
- **🧱 H Duvarı (27. bölüm):** yeşil tuğla ızgarası içinde gri çelik H; kolların arasındaki ceplerde zincir reaksiyonu. Altında siyah siluet düşmanlar devriye gezer, top değince paramparça olurlar. Turuncu raket, beyaz toplar; küpler ▲ +3 ×3 ↔ ★.
- **🐉 Ejder Arenası (28. bölüm):** yeşil kareli zemin, kırmızı üst çizgi, üstte sarı tuğlalar, altta beyaz L duvarlı labirent. Sol altta SSJ Goku ile Frieza dövüşür; kırılan tuğlalar gökkuşağı Ki barını doldurur, dolunca (125 tuğla) Kamehameha bir şeridi yakar; ışının yaktıkları barı doldurmaz. Sarı toplar. Kenardaki tampon, falso ve portal şeritleri zeminin üstünde durur; arka plan videon ya da resmin zeminin altından hafifçe seçilir.
- **🌀 Labirent (29. bölüm):** gri çerçeve ve sol altta tünel duvarları, içi kırmızı tuğla ızgarası. İnce turuncu raket, beyaz toplar. Alt kapıdan giren top yeşil ×3'ü düşürür ve zincir reaksiyonu başlar; bitince "TEBRİKLER / Kazandın!" kartı + 3 yıldız.
- **🌌 Kaos Çekirdeği (30. bölüm, final):** 100 canlı boss. Raketin yerini işaretleyip 1 sn sonra dikey **ışın** indirir (değerse sersemletir, işaretten kaç). Canı 2/3'e ve 1/3'e inince **kalkan** açar: altındaki 4 tuğlayı kırınca (ya da 20 sn sonra) düşer; kıran oyuncuya **ÇOKLU** kapsülü bırakır. Her boss'un kendi rengi ve başlığı vardır. Kampanyada Buz Kraliçesi kalkan, Kuzey Işığı ışın, Siber İmparator ikisini birden kullanır.
- **🏆 Oyunun sonu:** Kaos Çekirdeği yenilince klasik ve iki kişilik oyunda **“OYUNU BİTİRDİN!”** kartı açılır: kupa, ışık huzmeleri, havai fişekler, fanfar ve koşunun özeti. Koşu bitmez: **“2. tura geç”** (boşluk / kolda A) aynı skor, can ve paktlarla 31. bölümden sürdürür. Klasik koşu kart açılır açılmaz kaydedilir; “Ana menü”ye dönsen ya da sayfayı kapatsan da boss'u yeniden yenmen gerekmez. İki kişilikte kayıt olmadığı için ikinci düğme “Oyunu bitir”dir, skoru yazar. Kart her turun sonunda (60, 90…) yine gelir; menüde oyunun adının üstünde 👑 durur. Kampanya, Boss Koşusu ve Sakin'in sonunda da havai fişekler patlar; parlama azaltılmışsa seyrek ve yavaştır.
- **Zor duvarların ayarı:** 12–15 ve 27–29. bölümlerde içeriden kırılan tuğlanın zinciri daha uzağa yayılır; bunlarda ve 17'de final zinciri daha erken (kalan %10–30) başlar; 12–15 ve 27–29'da top biraz yavaştır ve küp hediyesi daha sık gelir. Gecikmeli, hatalı botla ölçüldü: ayarsız hâlleri komşularından 3–10 kat çok can yiyordu, artık bölüm başına ortalama 2–5 can.
- **Piksel duvarlar (12–29)** 🎯 Meydan panelindeki kendi düğmeleriyle her zaman pratik olarak oynanır; kazanınca toplar sahaya saçılır ve kariyerde **Yenilen duvar** sayacı artar.
- **Her 3 bölümde +1 can:** klasik oyunda 3, 6, 9… bölümü bitirince bir can kazanılır (en çok 9); o bölümlerde üstteki bölüm yazısının yanında ♥ durur. Öteki modlarda yoktur.
- **Modlar (Sakin/Kolay/Orta/Zor):** menüden hapla seçilir. Kolay: 5 can, top ×0.85 · Orta: 3 can · Zor: 2 can, top ×1.15. Yalnız hız ve can değil — raket genişliği (kolayda ×1.12, zorda ×0.88), kapsül oranı, lanet sıklığı ve puan çarpanı (zorda ×1.35, kolayda ×0.75) da moda bağlıdır. Topun en yüksek hızı da öyle (Orta ve Zor 640, Kolay 544, Sakin 480 px/sn): Kolay, ileri bölümlerde de Orta’dan yavaş kalır. Süreli 3. yıldızların ve boss görevinin süresi Kolay ve Sakin’de topun yavaşlığı oranında uzar.
- **🌿 Sakin:** kaybetmeden oynamak isteyenler ve küçük çocuklar için. Sahadaki son top alttaki çimenden geri seker (çoklu toplardan biri düşebilir, tutmak yine işe yarar), kalplerin yanında **∞** yazar. Top yavaştır (×0.75) ve bölüm ilerledikçe hızlanmaz, raket geniştir (×1.35); lanet, kötü kapsül, boss saldırısı, pakt ve Dramaturg görevi yoktur, ekran sarsıntısı ve parlamalar azalır. Piksel duvarlarda top daha çok kırar, küp hediyesi 9 sn'de bir gelir. 30 bölüm sırayla oynanır; kaldığın bölüm `bb_calm` içinde saklanır ve menüde **Devam et · Bölüm N** olarak bekler, klasik koşunun kaydına dokunmaz. Rekor, liderlik tablosu, kariyer ve başarımlar sayılmaz. Öteki modlarda (kampanya, hayatta kalma, boss koşusu, iki kişilik) Sakin yalnız kolaylık verir: 7 can (hayatta kalma yine tek can), yavaş top, geniş raket, seyrek lanet, puan ×0.5; orada kaybetmek vardır. Günlük, haftalık ve kapışma etkilenmez.
- **🗺️ Kampanya — 8 Dünya Turu:** 40 bölüm (her dünyanın 5.'si boss), dünya temaları (kampanyadan çıkınca kendi teman geri gelir), bölüm başına 1-3 yıldız (bitir · can kaybetme · 8 combo; boss'ta can×0,7+30 sn (Tünel Ustası 90, Kuzey Işığı 100, Buz Kraliçesi ve Kan Kontu 115, Derinlik Devri 140, Siber İmparator 150; uzun telefon sahasında son ikisi 165 ve 190), piksel duvarda Mikro 20, Koridor 45, Mozaik 75, Adalar 100 sn süre sınırı — hedef servis beklerken, kaçan yıldız bölüm sonunda yazar), kilitler ve kalıcı ilerleme; 8 yeni boss (final: SİBER İMPARATOR, mermi yağmurlu); boss canı dünya başına tanımdan +%10 (son boss 238 can), bölümler panelde de oyunda da **dünya-bölüm** (3-5) diye yazılır, kampanya liderlik tablosu, 3 tur ve 2 yıldız başarımı; panelde toplam (★ n/120) ve dünya başına (★ n/15) yıldız sayısı görünür. 🎯 Meydan panelindeki **🗺️ Kampanya'yı aç** düğmesiyle açılır.
- **💪 Destek (kampanya):** aynı bölümde üst üste yanan oyuncuya artan yardım. 2. yanıştan sonra KALKAN×3; 3.'de buna +1 can ve boss canı −%15; 4.'de +2 can ve −%30; 5.'de KALKAN×5 ve −%45; 6.'dan sonra KALKAN×6 ve −%60. Oyun sonu kartı bir sonraki denemede ne geleceğini, servis ekranı ne geldiğini yazar; panelde o bölümün düğmesinde 💪 görünür. Bölüm geçilince biter. Menüye dönmek ya da oyunu bitirmek yanış sayılmaz (`bb_campaign` içinde `fails`). Boss'un canı azalınca süreli yıldızın süresi de aynı oranda kısalır, yıldız ucuzlamaz.

## Tünel Fırtınası (13. bölüm)

- **Piksel duvar:** sahanın üst yarısı yaklaşık **3000 küçük mavi piksel tuğladan** oluşan tek bir duvardır. Her tuğla tek vuruşta kırılır. Duvar bölüm başında yukarıdan aşağı belirir.
- **Çelik tüneller:** duvarın içinden **kırılmaz gri çelik** iki tünel geçer: solda **L**, sağda **sarmal**. Girişleri duvarın altına açılır, içlerindeki oklar akış yönünü gösterir.
- **Tünele gir, içeriden oy:** tünele giren top boru gibi hızlanarak çıkışa taşınır ve duvarın içine fırlar. Tünelden çıkan top kırdığı her tuğlada **zincir reaksiyon** başlatır: komşu pikseller tutuşup dalga dalga kırılır, çelik dalgayı durdurur. İlk zincir en büyüğüdür (**ZİNCİR REAKSİYON!**).
- **Küpler:** her tünel çıkışında üst üste iki küp durur: **sarı +3** ve **turuncu x3**. Top küpe değince küp düşer; **raketle yakala**. **+3** raketten üç yeni top fırlatır, **x3** sahadaki her topu üçe katlar (en çok **300 top**). Yakalanan ya da kaçan küp birkaç saniye sonra çıkışta yeniden belirir.
- **Top fırtınası:** 30 topu geçince **🌪 TOP FIRTINASI!** başlar, ekran mavi nabızla atar. 300'e ulaşınca **MAKSİMUM** duyurulur. Sol altta top sayacı görünür.
- **Final:** duvarın son %20'si kalınca kalan pikseller kendiliğinden tutuşur (**FİNAL ZİNCİRİ!**), son kırıntıları kovalamak gerekmez. Duvar bitince **"TEBRİKLER / Kazandın!"** kartı açılır, **3 yıldız** sırayla zıplayarak dolar (bölümde kazanılan puan, en yüksek top sayısı; duvarı bitirmek 3000 puandır).
- **Nereden oynanır:** klasik oyunda CORE/BREAK'ten (12. bölüm) sonra gelir. **🎯 Meydan → 🌀 Tünel Fırtınası'nı oyna** ile her zaman pratik olarak açılır.

## Diller (25)

Oyun **25 dilde** oynanır: Türkçe, English, Deutsch, Français, Español, Italiano, Português (Brasil), Русский, Українська, Polski, Nederlands, Svenska, Ελληνικά, Čeština, Română, Magyar, Azərbaycanca, العربية, فارسی, हिन्दी, Bahasa Indonesia, Tiếng Việt, 简体中文, 日本語, 한국어.

- **Dil seçimi:** ⚙️ Ayarlar → 🎮 Oyun sekmesinin başındaki **🌐 Dil · Language** listesinden. Seçince sayfa o dilde yeniden açılır (oyun kayıtların, ayarların, kariyerin aynen kalır).
- **İlk açılış:** daha önce dil seçilmediyse tarayıcının dili kullanılır; listede yoksa İngilizce açılır.
- **Her şey çevrilidir:** menüler, paneller, tuval yazıları (HUD, duyurular, oyun sonu, Tünel Fırtınası'nın kazanma kartı), kapsül ve lanet adları, başarımlar, koleksiyon kartları, ipuçları. Uzun çeviriler kartlara ve kapsüllere sığacak şekilde küçülür.
- **Sağdan sola:** Arapça ve Farsçada arayüz sağdan sola akar; Farsçada sayılar Fars rakamlarıyla yazılır.
- **Rastgele tema ve şarkı adları** her dilde o dilin kelime sırasıyla kurulur (ör. Türkçe "Sisli Okyanus" → İngilizce "Misty Ocean", Fransızca "Océan de brume", Japonca "霧の海").
- **Çevrim içi kapışma:** maç akışındaki olaylar her oyuncuya kendi dilinde gösterilir; farklı dillerdeki oyuncular aynı odada oynayabilir.

## Tutundurma paketi (2026-10)

- **İlk oyun sade başlar:** hiç oyun bitirmemiş ve 2. bölümü görmemiş oyuncunun ilk bölümünde (klasik oyun, kampanya ve iki kişilik) pakt, lanet ve lanet görevi yoktur; ilk pakt 2. bölümde sorulur. Lanet yoğunluğunu Kâbus yapan bunu atlar.
- **Lanet Paktı:** ilk bölümde (kontrol noktasından başlayınca orada) ve her 5. bölümün başında 3 risk/ödül paktı; koşu boyunca sürer, istersen seçmezsin. Seçtiklerin ve etkileri duraklatma kartında yazar. Bedeli seçildiği bölümde hemen başlar (sert tuğla, virüs, boss canı); tek candayken can isteyen, lanetler kapalıyken lanetle ilgili paktlar sunulmaz. Bir sonraki teklife kadar yalnız piksel duvar varsa (klasikte 15–29) tuğla paktları (Sert Tuğlalar, Virüs Salgını, Altın Ateşi), boss yoksa Boss Avcı da sunulmaz. Klasik oyunda, kampanyada ve şarkı bölümlerinde vardır; günlük, haftalık, hayatta kalma, boss koşusu, pratik, editör ve kapışmada yoktur. Kalkan Ustası her bölümün başında 1 kalkan verir (can kaybında yenilenmez), Sıfır Nokta tek cana karşılık puanı ×2 yapar.
- **Son Top Bahsi:** Son can gidince bir kez 1 canla devam + lanet bedeli.
- **Dramaturg:** Her bölüme isteğe bağlı görev (tuğla kır, combo yap, boss'u süresinde yen; piksel duvarda combo yerine duvarın uzunluğuna göre 6–22 küp yakala…); hedefler bölümde gerçekten bulunan tuğlalara göre konur, boss'un süresi canına göredir (kampanyadaki süreli yıldızla aynı: can×0,7+30 sn) ve görev yalnız canı 80'i geçmeyen kalkansız boss'larda çıkar; hedefe bölümü bitiren son tuğlayla varmak da sayılır; "{n} tuğla kır" ve "Bir lanet atlat" yalnız 1–2. bölümde (ve kapışmada) çıkar, sonrasında süreli tuğla (3–11. bölüm), lanet altında 10 tuğla ve lanet altında can kaybetmeme görevleri vardır; kaçan görev göstergede ✗ ile soluk yazılır; zor anda nefes, uzun sessizlikte gösteri.
- **Koleksiyon:** 22 lanet + 14 tuğla + 11 boss (3 klasik, 8 kampanya) + 16 kapsül kartı; kapsül kartları yakalanmadan da okunur, ilk yakalayışta ne yaptığı ekranda yazar; yenilen boss'un kartında huyları (kalkan, ışın, mermi yağmuru, tuğla dikme) durur; Kırılmaz kartı çarpınca açılır; 1/5/15 eşiklerinde seviye, lanet kartı süreyi kısaltır.
- **Hayalet Koşu:** En iyi klasik koşunun hayaleti yeni koşuda tempo tutar (yalnız 1. bölümden başlayan klasik oyun; öteki modlar ve kontrol noktasından başlayan koşular kaydedilmez); `BBG1:` koduyla paylaşılır. Yüklenen arkadaş hayaleti (🆚) ayrı saklanır (`bb_rival`) ve onun yerine yarışır; **🗑 Sil** önce onu kaldırır, kendi kaydın durur.
- **Haftalık Kaos Tohumu:** Her hafta herkese aynı koşu: duvarlar, her bölümün kapsül ve lanet sırası tohumdan gelir, oynayışa göre kaymaz. Zorluk (Orta) ve lanet yoğunluğu (Normal) sabittir, ayarlardan etkilenmez. **📤 Sonuç kodu** haftanın en iyi sonucunu `BBW1:` koduyla paylaşır; arkadaşının kodunu kutuya yapıştırıp **📥 Kodu yükle** deyince kartta kaç puan önde ya da geride olduğun yazar, koşuda onu geçince duyurulur. Başka haftanın kodu kabul edilmez.
- **Şarkıdan Bölüm:** BPM/bas/tiz analiziyle 3 bölüm (+ boss). BPM, ses yükselişlerinin en iyi örtüştüğü aralıktan bulunur (70–180; çok hızlı ya da yavaş parçada yarısı ya da iki katı çıkabilir), belirgin vuruş yoksa "–" yazar; `BBS1:` koduyla paylaşılır.

## Lanetler (engeller)

Oyun sırasında rastgele aralıklarla bir **lanet** gelir: ekranın ortasında 1.2 sn önceden "⚠ AD" diye duyurulur, sonra başlar; daha önce hiç atlatmadığın bir lanetse ne yaptığı raketin üstünde kısaca yazar (aynı açıklama koleksiyon kartında da durur); HUD'da kalan süresiyle mor etiket olarak durur. Lanet aktifken kırılan her tuğla (piksel tuğlalar dahil) **×1.5 puan** verir. Lanet sürerken bölümü bitirmek o laneti atlatmak sayılır. Bölüm bitince lanetler, meteorlar, mermiler ve engeller dağılır. Oyun sonunda **atlatılan lanet** sayısı gösterilir. Can kaybında ve bölüm geçişinde tüm lanetler silinir, her can/bölüm başında kısa bir nefes payı vardır; bölüm ilerledikçe sıklaşırlar.

**⚙️ Ayarlar → Lanetler**: **Kapalı** · **Az** (~26 sn'de bir, aynı anda 1) · **Normal** (~16 sn, aynı anda 2) · **Kâbus** (~8 sn, aynı anda 3, süreler ×1.25, grup kısıtı yok). Kâbus dışında aynı gruptan (görüş / kamera / fizik / raket) aynı anda tek lanet olur.

| Lanet | Süre | Etkisi |
|---|---|---|
| Görünmez raket | 8 sn | Raket yalnızca vuruşta ve 1.6 sn'de bir anlık belirir |
| Hayalet top | 7 sn | Top rakete yaklaşana kadar yalnızca ara ara görünür |
| Karanlık | 9 sn | Ekran kararır, yalnızca topların ve raketin çevresi aydınlık |
| Elektrik kesintisi | 8 sn | Ekran düzenli aralıklarla tamamen kararır |
| Sis | 10 sn | Sahanın ortasını kalın bir sis bandı kaplar |
| Ayna dünya | 8 sn | Görüntü yatay aynalanır (kontroller değişmez!); yazılar okunur kalır |
| Sarhoş kamera | 8 sn | Ekran sallanır, döner, yakınlaşıp uzaklaşır |
| Rüzgar | 9 sn | Top sürekli bir yana itilir |
| Ağır yerçekimi | 8 sn | Yukarı giden top yavaşlar, düşen hızlanır, yön aşağı bükülür |
| Nabız | 8 sn | Top hızı dalga dalga artıp azalır |
| Buzlu raket | 9 sn | Raket kayar: hedefi geçer, geç durur |
| Yarık raket | 8 sn | Raketin ortasında top genişliğinde bir boşluk; top oradan düşer. Raket bu sürede %25 uzar |
| Sahte toplar | 8 sn | Gerçeğinden ayırt edilemeyen 3 top: raketten geçer, tuğla kırmaz |
| Meteor yağmuru | 8 sn | Yukarıdan meteorlar düşer; rakete değerse sersemletir (lazer vurur) |
| Daralan duvarlar | 10 sn | Yan duvarlar 110 px içeri kapanır |
| Gezgin bariyerler | 12 sn | Sahada kayan iki kırılmaz bariyer |
| ZIK ZIK top | 8 sn | Topun uçuş yolu dalgalanır; nişan almak zorlaşır |
| Tavan çöküyor | anlık | Tüm tuğlalar bir sıra aşağı iner (piksel duvarlarda çıkmaz) |
| Düşen duvar | 12 sn | Duvar ~4 sn'de bir sıra iner; bitirmeden düşersek raket tehlikede (piksel duvarlarda çıkmaz) |
| Diriliş | anlık | Kırılmış 3 tuğla bölüm başındaki haliyle geri gelir: kalkanı dolu, ikizi bağlı, buzu çözülmüş (duvar indiyse inmiş yerlerine) |
| Zırhlanma | anlık | Tuğlalar +1 dayanıklılık kazanır (en çok 3) |
| UFO baskını | anlık | Geçen UFO kötü kapsül bırakır; 2 vuruşta düşer, +750 ve iyi kapsül |

## Rekabet (⚔ Rekabet paneli)

**Oyuncu adı** liderlik tablosunda ve maçlarda görünür.

**Dereceli lig:** ⚔️ Kapışma sekmesinin en üstünde rütbe kartın durur: lig, puan (**LP**), sonraki lige kalan puan, en yüksek puanın (zirve) ve dereceli galibiyetlerin. **🏅 Dereceli maç** 3 bot ve 3 dakikalık bir kapışma başlatır. Botların puanı seninkine yakındır (biri ~110 LP zayıf, biri denk, biri ~110 LP güçlü), güçleri de puanlarından türetilir: 900 LP = Çaylak, 1250 = Usta, 1600 = Efsane, arası yumuşak geçiş; 2000'e kadar daha da güçlenir, 400'e kadar daha da zayıflar. Kazandıkça rakipler zorlaşır, kaybettikçe kolaylaşır.

- **Puan:** çok oyunculu Elo. Her rakiple ikili karşılaştırma yapılır: önünde bitirdiğin rakip kazandırır, arkanda kaldığın kaybettirir; güçlü rakibi geçmek çok, zayıfı geçmek az kazandırır. Denk 4 kişilik maçta 1. ≈ +20, 4. ≈ −20 LP.
- **Yerleştirme:** ilk 5 dereceli maçta puan iki kat hızlı oynar (K = 64, sonra 40). Herkes 1000 LP (Bronz) başlar.
- **Ligler:** 🥉 Bronz (<1100) · 🥈 Gümüş (1100) · 🥇 Altın (1250) · 💠 Platin (1400) · 💎 Elmas (1550) · 👑 Usta (1700) · 🔥 Efsane (1850). Lig atlayınca ya da düşünce ekranda duyurulur.
- **Terk:** bitmemiş dereceli maçı bırakmak (yeni maç başlatmak, odadan ayrılmak, sayfayı kapatıp açmak) son sıra sayılır. Oda sahibiyle bağlantı koparsa maç puansız biter.
- Dereceli maçta rakip kartlarında ve sonuç ekranında herkesin ligi ve puanı, sonuç ekranında da kazandığın/kaybettiğin puan görünür. Menüde rekorunun yanında ligin yazar.
- **Botlarla kapışma** bölümündeki ayarlı maçlar dostluk maçıdır: puanı değiştirmez, istatistiklere ve başarımlara sayılır.

**Kapışma kuralları:** herkes aynı anda, 3 canla ve normal hızla başlar; zorluk ve lanet ayarların maçı etkilemez (raket, kapsül, puan çarpanı Orta; lanet süresi Normal) (3-2-1 geri sayım). Maç 2 / 3 / 5 dakika sürer; süre bitince en yüksek skor, ya da son ayakta kalan kazanır (elenenler elenme sırasına göre dizilir). Tuğla kırdıkça **saldırı enerjisi** dolar (tuğla +1, 5+ combo'da +2, bölüm +6, boss +12, ÇILGIN MOD +5); 10'a ulaşınca seçtiğin hedefe (**Lider / Rastgele / Son sıradaki**) otomatik bir **lanet** gider. Gelen saldırı ekranda "⚔ Ad: LANET" diye duyurulur; **KALKAN** hakkın varsa saldırıyı engeller, aynı anda 3 lanet varsa saldırı boşa gider. Kapışmada rastgele lanetler kapalıdır, lanetler rakiplerden gelir. Tuvalin yanında (dik telefonda üstünde) canlı rakip kartları (sıra, skor, can, bölüm ilerlemesi, lanetli durumu, saldırı akışı), HUD'da kalan süre, sıran ve saldırı enerjisi çubuğu görünür.

**Botlarla (dostluk):** 1–7 bot; seviye **Çaylak** (saldırı yemezse ~800 puan/dk, 3 dakikayı ~%28 ihtimalle bitirir) · **Usta** (~4600/dk; ortalama oyuncu 3 bota karşı iki maçta bir kazanır) · **Efsane** (~7400/dk; üç maçta bir) · **Karışık**. Botlar fiziksiz ama istatistiksel olarak gerçekçi oynar: tuğla kırar, combo yapar (raket vuruşunda sıfırlanır gibi), bölüm atlar, can kaybeder, birbirlerine ve sana saldırır; lanetlendiklerinde 8 sn yavaşlar ve daha çok can kaybeder. Bot maçında duraklatınca maç saati de durur.

**Arkadaşlarla (çevrim içi, sunucusuz):** oyunlar WebRTC veri kanalıyla doğrudan bağlanır.
1. Oda sahibi **🏠 Oda kur**'a basar; ilk davet kendiliğinden hazırlanır. **📤 Daveti gönder** telefonda paylaşım menüsünü açar, bilgisayarda panoya kopyalar. Sonraki her arkadaş için **➕ Davet kodu oluştur** (bir davet tek kişiliktir).
2. Arkadaş bağlantıya dokunur: oyun açılır, cevabı hazırdır → **📤 Cevabı gönder**.
3. Oda sahibi cevap bağlantısına dokunur ve odanın açık olduğu sekmeye döner; arkadaşı bağlanır, lobide isimler görünür. İstenirse **Ek bot** ekleyip **⚔ Maçı başlat**.

Bağlantılar `#bbo=` (davet) ve `#bba=` (cevap) ile biter, kod adresin # sonrasında durduğu için siteye gönderilmez. Cevap bağlantısı yeni sekmede açılınca cevap odanın sekmesine bu cihazın deposuyla (`bb_netans`) geçer; olmazsa bağlantı ya da mesajın tamamı kutuya yapıştırılıp **Bağla**'ya basılır. Oyun dosyadan (`file://`) açıldıysa bağlantı yerine aynı yolla ~650 karakterlik kod paylaşılır: arkadaş **🔗 Odaya katıl** → kodu yapıştırır → **Cevap kodu oluştur**. Cevap geç gelse de iki taraf 15 dakika boyunca 8 saniyede bir yeniden dener; ikisinde de oyun ekranda açık kalmalıdır.

**Sayfa yeniden açılırsa** (telefon, mesajlaşma uygulamasına geçince arka plandaki sekmeyi kapatabilir) oda kaybolmaz: oda sahibine yeni oda ve yeni davet, daha bağlanmamış misafire aynı davetten yeni cevap kendiliğinden hazırlanır; bağlıyken kopan misafire yeni davet istemesi söylenir. Rol bu sekmede bir saat hatırlanır (`sessionStorage`, `bb_room`).

Oda sahibi **Dereceli: Açık** seçerse (varsayılan) maç herkes için derecelidir: her oyuncu bağlanırken kendi puanını getirir (lobide ligiyle görünür), maç sonunda herkes kendi puan değişimini aynı formülle hesaplar. Ek botların puanı seviyelerinden gelir (Çaylak 900, Usta 1250, Efsane 1600).

En çok 4 insan (oda sahibi merkezdedir, botları da o çalıştırır). Skorlar saniyede 4 kez eşitlenir; çevrim içi maçta duraklatma yoktur, ⏸ yerine **✕** çıkar: iki kez basınca (klavyede Esc ya da P, kolda Start) maçtan ayrılıp menüye dönersin; elenen oyuncu maç bitene kadar izler ya da **🚪 Maçtan ayrıl** ile çıkar; bağlantısı kopan oyuncu elenmiş sayılır. Ayrılan anında, sessizce kopan 12 sn içinde fark edilir; oda sahibi giderse maç biter ve puan değişmez. Maç aralarında oda açık kalırken herkes botlu maç ya da başka mod oynayabilir. Maç sürerken başka moda geçen misafir elenir; oda sahibi geçerse maç puansız biter, oda yine açık kalır. Bağlantı kurulurken adres öğrenmek için Google'ın genel STUN sunucusu (`stun.l.google.com`) kullanılır, oyun verisi oradan geçmez. Çok sıkı ağlarda (simetrik NAT) doğrudan bağlantı kurulamayabilir.

**Liderlik tablosu:** bu cihazda, **Klasik**, **🚩 Kontrol noktası** (bölüm sütununda başlangıç–bitiş, ör. 6–9), **Hayatta Kalma**, **Kampanya**, **Boss Koşusu**, **İki kişilik** ve **Kapışma** için ayrı ilk 10 (ad, skor, bölüm, kapışma sırası, tarih; `bb_leaderboard`). Oyun sonu ekranında tablodaki yerin gösterilir. Rekor da moda göre ayrıdır: oyunda ve oyun sonunda o modun rekoru görünür, menüdeki rekoru yalnızca klasik ve günlük koşular yükseltir.

## Kariyer (🏅 Kariyer paneli)

**İlerleme yedeği:** Kariyer panelinin 💾 Yedek sekmesindeki **💾 Yedek dosyası indir** bütün `bb_*` kayıtlarını tek JSON dosyasına koyar; **📂 Yedekten yükle** (iki tıkla onaylı) başka tarayıcıda ya da cihazda geri getirir ve mevcut ilerlemenin yerine geçer. İlk oyundan sonra tarayıcıdan kayıtları kalıcı tutması istenir (`navigator.storage.persist`; Firefox izin penceresi açtığı için orada istenmez), verilirse panelde 🔒 yazar. Depo kapalı ya da doluysa oyun bir kez uyarır; ilerleme sekme kapanana kadar bellekte kalır ve yedek dosyasına girer.

Araç çubuğundaki **🏅 Kariyer** (ya da Rekabet panelindeki **📊 Kariyer ve başarımlar**) açar. Hepsi bu cihazda saklanır (`bb_career`); 💾 Yedek sekmesindeki **Kariyeri sıfırla** (iki tıkla onaylı; onay 5 sn sonra ya da panel kapanınca düşer) puanı, sayaçları, geçmişi ve başarımları siler.

- **Rütbe kartı:** lig, LP, sonraki lige ilerleme çubuğu, yerleştirme durumu, zirve puan.
- **21 sayaç:** klasik oyun, kırılan tuğla, en iyi combo, en uzak bölüm, yenilen boss, ÇILGIN MOD, atlatılan lanet, yakalanan kapsül, oynama süresi, kapışma, galibiyet (yüzdesiyle), podyum (ilk 3), en uzun galibiyet serisi (şu anki seriyle), dereceli maç ve galibiyet, çevrim içi maç, gönderilen saldırı, kalkanla engellenen saldırı, dramaturg görevi, yeni tür tuğla, yenilen piksel duvar. Sayaçlar oyun sırasında canlı artar; klasik oyunlar da kapışmalar da sayılır.
- **Son maçlar:** son 20 kapışma: tarih, mod (🏅 dereceli / 🤖 botlar / 🌐 çevrim içi), sıra (🏆 kazandın, 🏳 yarıda kaldı), skor, LP değişimi.
- **Başarımlar:** 38 başarım. Kilitli olup sayılanlarda (1.000 tuğla, 60 yıldız gibi) ne kadar yaklaştığın çubukla görünür. Açıldığı anda tuvalin üstünde bildirim çıkar (tam ekranda da), kısa bir melodi çalar; birden çok başarım açılırsa bildirimler sırayla gelir. Kilitli başarımlar panelde soluk görünür, açılanın üstüne gelince açıldığı tarih yazar. 10 başarım yeni bir görünüm de açar (🎁): panelde altında yazar, açılınca ayrıca bildirilir, ⚙️ Ayarlar → Görünüm'den seçilir.

| | Başarım | Nasıl açılır |
|---|---|---|
| 🧱 | İlk Tuğla | İlk tuğlanı kır |
| 🏗️ | Yıkım Ekibi | Toplam 1.000 tuğla kır |
| 🔗 | Zincirleme | 20 combo yap |
| ★ | Çılgın | ÇILGIN MOD'a gir · 🎁 🔥 Mavi alev izi |
| 👹 | Boss Avcısı | Bir boss yen · 🎁 💣 Bomba topu |
| ⚙️ | İmparator Düştü | Demir İmparator'u yenip 11. bölüme ulaş · 🎁 🌋 Lav raketi |
| 🌀 | Labirentin Sonu | 11. bölümü de bitir |
| 🌌 | Kaosun Sonu | Kaos Çekirdeği'ni yenip 31. bölüme ulaş · 🎁 🌌 Kaos topu |
| 💯 | 50.000 Kulübü | Tek oyunda 50.000 puan topla |
| 🔮 | Lanet Avcısı | Toplam 50 lanet atlat |
| 💊 | Kapsül Bağımlısı | Toplam 100 kapsül yakala |
| 🧬 | Yeni Nesil | Yeni türden bir tuğla kır |
| 🎨 | Çeşitlilik Ustası | Yeni türlerden toplam 100 tuğla kır |
| 🧱 | İlk Duvar | Bir piksel duvar kazan · 🎁 ⚽ Futbol topu |
| 👑 | Duvarlar Kralı | 10 piksel duvar kazan |
| 💰 | Altın Yağmuru | Bir ödül turunda hiç altın ve elmas kaçırma |
| 📖 | Koleksiyoncu | Koleksiyondaki bütün kartları bul |
| 🌍 | İlk Dünya | Kampanyada bir dünyayı bitir · 🎁 🪐 Gezegen topu |
| 🗺️ | Turun Yarısı | Kampanyada 4 dünyayı bitir · 🎁 🧊 Buz raketi |
| 👑 | Tur Şampiyonu | Kampanyayı baştan sona bitir |
| 🪓 | Taht Deviren | Boss Koşusu'nu baştan sona bitir · 🎁 👑 Kral raketi |
| ⭐ | Yıldız Avcısı | Kampanyada 60 yıldız topla · 🎁 ✨ Yıldız tozu izi |
| 🌟 | Kusursuz Tur | Kampanyada 120 yıldız topla |
| ⚔ | İlk Kapışma | Bir kapışmayı bitir |
| 🏆 | İlk Zafer | Bir kapışmayı kazan |
| 📈 | Seri Galip | 3 kapışmayı üst üste kazan |
| 🚀 | Durdurulamaz | 5 kapışmayı üst üste kazan |
| 🎪 | Kalabalığın Kralı | 8 kişilik bir maçı kazan |
| 🤖 | Makine Avcısı | Efsane güçte (1600+ LP) bot olan bir maçı kazan |
| ✨ | Kusursuz | Hiç can kaybetmeden bir kapışmayı kazan |
| 💓 | Son Nefes | Tek canın kalmışken bir kapışmayı kazan |
| 🌐 | Sokakların Kralı | Arkadaşlarınla oynanan bir maçı kazan |
| 💣 | Sabotajcı | Toplam 50 saldırı gönder |
| 🛡 | Kalkan Duvarı | 10 saldırıyı kalkanla engelle |
| 🎖 | Yerleşti | 5 yerleştirme maçını tamamla |
| 🥇 | Altın Lig | Altın lige yüksel · 🎁 🥇 Altın raket |
| 💎 | Elmas Lig | Elmas lige yüksel |
| 🔥 | Efsane Lig | Efsane lige yüksel |

## Meydan okuma (🎯 paneli)

Araç çubuğundaki **🎯 Meydan** düğmesi şunları beş sekmede açar (☀️ Bugün: günün görevleri, günlük ve haftalık koşu · 🎮 Modlar · 🧱 Bölümler · 🎵 Şarkı · 👻 Hayalet):

- **🔥 Hayatta Kalma:** tek can (ilk 15 saniyede düşen top geri gelir), sonsuz koşu — top sürenle hızlanır (en çok ×1.8), puan ×1.5, pakt ve son top bahsi yok; skorlar kendi liderlik tablosuna yazılır. Rekorun 🎮 Modlar sekmesinde kuralların yanında durur.
- **👥 İki kişilik:** aynı ekranda iki raket, ortak skor ve can. Soldaki raket **A / D** (Fransızca klavyede Q / D), sağdaki **← →** ya da fare; telefonda her parmak yakınındaki raketi sürükler; ilk oyun kolu soldakini, ikincisi sağdakini yönetir (tek kol varsa sağdaki klavye ya da fareyle oynar). Raketler birbirinin içinden geçemez, servis sırayla değişir. GENİŞ, lazer, yapış ve lanetler iki rakete de işler; kapsülü ve küpü hangisi yakalarsa sayılır, boss ikisini de hedef alır. Yapışan topu herkes kendisi bırakır: solda **W**, sağda **↑** ya da tıklama, telefonda kendi tarafına dokunmak, kolda herkesin kendi **A** düğmesi (boşluk ikisini de bırakır). Altta herkesin kazandırdığı puan kendi raketinin renginde durur, önde olan 👑 taşır: puan topu son karşılayana, lazeri atana ya da kapsülü yakalayana yazılır; zincirleme patlamalar son kazanana gider, ikisinin toplamı skora eşittir. Oyun sonu kartında ve paylaşılan yazıda da görünür; kartta kimin kaç top karşıladığı da yazar. Kendi liderlik tablosu vardır; klasik ilerlemeyi ve bölüm kilitlerini değiştirmez, pakt ve son top bahsi yoktur
- **🤖 Yapay zekâyla birlikte oyna:** aynı mod, soldaki raketi insan hızında oynayan yapay zekâ yönetir ve yalnız kendi tarafına düşen toplara gider. Pratik sayılır: rekor ve kariyer yazılmaz
- **👹 Boss Koşusu:** oyundaki 11 boss (klasik 3, kampanya 8) can sırasıyla, %30 az canla art arda gelir. Her 3 boss'ta bir can kazanılır; pakt ve son top bahsi yok. Skorlar kendi liderlik tablosuna, en uzun koşu ve bitirme süresi `bb_rush` içine yazılır.
- **📅 Günün görevleri:** her gün üç kısa görev. Biri ısınma (150 tuğla kır · 4 bölüm bitir · 20 kapsül yakala, **10 altın**), biri beceri (bir boss yen · ÇILGIN MOD'a 3 kez gir · 10 lanet atlat · 15 küp yakala · bir piksel duvar kazan, **15 altın**), biri mod (kampanyada 2 bölüm geç · bugünün koşusunu başlat · Boss Koşusu'nda 3 boss yen · Hayatta Kalma'da 60 sn dayan · bir kapışmayı bitir, **20 altın**). Botla ölçülen süre görev başına 1–8 dakika. Yapamayacağın görev gelmez: piksel duvarlara varmadıysan küp ve duvar, lanetler kapalıysa ya da zorluk Sakin'deyse lanet görevi çıkmaz; aynı görev art arda iki gün gelmez. Bütün modlarda, Sakin'de ve yapay zekâyla birlikte oynarken sayılır; bölüm pratiğinde, editörde ve yapay zekâ izlerken sayılmaz. Mod ve boss görevinin yanındaki **▶** doğrudan o oyunu açar. Görev bitince küçük bir bildirim çıkar; menüdeki ☀️ Günlük kartı kaçının bittiğini yazar (📅 1/3). Liste gece yarısı yenilenir, `bb_tasks` içinde durur.
- **Günlük meydan okuma:** her gün **tek deneme**. Koşu **1 can**, **Kabus** lanet yoğunluğu ve **+%15 top hızı** ile başlar; ilk 15 saniyede (**🛟 TOP GÜVENDE** etiketi) düşen top can almadan rakete döner; zorluk (Sakin/Kolay/Orta/Zor) ve Dramaturg ayarı etkilemez, herkes aynı kurallarla oynar. Deneme başladığı anda kullanılmış sayılır; sayfayı yenilemek yeni deneme açmaz. Skor her bölüm sonunda ve sekme kapanırken kaydedilir (haftalık, hayatta kalma ve kampanyada da). Deneme bitince kartta bugünkü skor ve yeni koşuya kalan süre yazar. Bugünkü skor, günlük en iyi ve üst üste oynanan gün serisi `bb_daily` içinde saklanır. Seri, dün de oynandıysa artar; bir gün atlanırsa 1'e döner.
- **Bölüm seçimi (pratik):** klasik oyunda ulaştığın en ileri bölüme kadar (1 her zaman açık) bölüm seçebilirsin. Seçilen bölüm **pratik koşu** olarak başlar; rekor, liderlik tablosu, kariyer sayaçları ve başarımlar sayılmaz. **En iyi süre** (`bb_times`) sayılır: 30 bölümün her biri için klasik ve pratikteki en hızlı bitiriş saklanır, bölüm düğmesinde ve bölüm sonu kartında görünür.
- **🗺️ Kampanya:** toplam yıldızın ve sıradaki bitirilmemiş bölüme götüren **▶** düğmesi.
- **🤖 Yapay zekâyı izle:** menüdeki ya da buradaki düğmeyle oyunu yapay zekâ oynar. Topun nereye ineceğini sekmeleriyle hesaplar, raketin neresiyle vuracağını seçer, serviste en iyi yönü bulup nişan çizgisi oraya gelince fırlatır, küp ve iyi kapsül toplar, ışın ve mermiden kaçar. Raket hızı sınırlıdır, can kaybedebilir. İstediğin an dokun, tıkla, yön tuşuna (kolda A'ya) bas: kısa bir sayımla raket sana geçer. **Seçtiğim bölümü yapay zekâ oynasın** açıkken bölüm ve duvar düğmelerini de o oynar. Pratik koşusu sayılır; koleksiyon ve bölüm süresi de yazılmaz.
- **🌀 Özel duvarlar:** piksel duvarlar, bölümü kilitli olsa bile düğmeleriyle her zaman pratik olarak oynanır.
- **☀️ rozeti:** bugünün günlük koşusu oynanmadıysa **🎯 Meydan** düğmesinde durur, seri sürüyorsa gün sayısını gösterir (ilk oyununu bitirmeden çıkmaz).

**Koşu özeti:** oyun sonu ekranı skorun yanında bölüm, süre, kırılan tuğla, en iyi combo, toplanan kapsül, atlatılan lanet ve yenilen boss sayılarını gösterir. Günlük koşuda ayrıca günlük en iyi ve seri; pratik koşuda “PRATİK” etiketi görünür.

## Bölüm editörü (✏️ Editör)

Kendi bölümünü çiz, test et ve arkadaşınla paylaş.

- 10 sütun × 12 sıralık ızgaraya paletten tuğla seçip tıkla ya da sürükle; sağ tık siler. Telefonda parmakla çizilir: palet, ızgara ve **▶ Test et** tek ekrana sığar; telefonu yan tutunca palet solda, ızgara sağda durur. Boss seçimi 👹, ad, kayıtlar, şablonlar ve paylaşım 📁 sekmesindedir; oradan bir bölüm açınca çizim kendiliğinden görünür.
- **↔** bir sırayı kayan sıra yapar · **🪞 Ayna** simetrik çizer · **↶ Geri al** (başka bölüm açmayı da geri alır; kaydedilmemiş çizim sayfa kapansa da kalır) · **🧹 Temizle** · **🎲 Rastgele** duvar.
- Oyundaki 11 **boss'tan** birini seçebilir (düğmede canı yazar; saldırıları da gelir; ilk 5 sıra ona ayrılır; editörde yenmek koleksiyon kartını açmaz) ya da oyundaki bir bölümü **şablon** olarak açıp değiştirebilirsin.
- **Klavye ve oyun kolu:** oklar kareler arasında gezer, Enter / boşluk (kolda A) seçili tuğlayı koyar; silmek için Silgi seçilir.
- **Paylaşılan bağlantı** oyun zaten açıkken de çalışır: bölüm editöre yüklenir, oyun duraklar, yarım kalan çizimin “Geri al” ile döner. Bozuk bağlantıda uyarı çıkar.
- **▶ Test et** bölümü hemen oynatır. Test koşusu rekora ve kariyere sayılmaz; bitince editöre geri dönersin.
- **🤖 Yapay zekâ denesin** bölümünü yapay zekâya oynatır; oyun sonu kartı geçip geçemediğini, süresini ve kalan canını yazar. Süresi yarışa katılmaz. İzlerken dokunup devralabilirsin.
- **⏱ Süre yarışı:** her çizimin en iyi süresi saklanır (`bb_edtimes`; tuğlalar değişince yeniden başlar) ve kodla, bağlantıyla birlikte gider. Arkadaşın bölümü açınca **🎯 Geçilecek süre** görünür, geçerse bildirim çıkar. Oyun sonundaki **📤** de bölümün bağlantısını paylaşır. Eski kodlar aynen çalışır.
- **💾 Kaydet** ile bu cihazda 30 bölüme kadar saklanır. Aynı adda başka bir bölümün varsa üstüne yazmadan önce sorar; **🗑 Sil** iki dokunuşla onaylıdır (tema ve hayalet silmede de öyle).
- **📤 Kodu al** `BBL1:` kodu, **🔗 Bağlantı** tıklanınca bölümü açan bir adres verir. Gelen kodu kutuya yapıştırıp **📥 Yükle**.

## Erişilebilirlik ve performans

- **Klavyeyle oyna:** tüm menüler oklarla ya da Tab ile gezilir, Enter ile seçilir. Menüdeki kartlar ekran okuyucunun da gördüğü gerçek düğmelerdir (tuvalin üstünde saydam durur). Esc paneli kapatır (yazı kutusundayken de). Lanet Paktı kartları **1 / 2 / 3** ile seçilir, **0** pakt yok.
- **Ekran okuyucu:** bölüm, boss ve oyun sonu duyuruları okunur. Her ayarın adı ve hangi seçeneğin açık olduğu da söylenir.
- **Okunur yazı:** panellerdeki yazılar 28 hazır temanın hepsinde WCAG AA karşıtlığını (4,5:1) tutar; soluk kalan renk kendiliğinden koyulaşır ya da açılır.
- **Açık zeminli temalar:** (Kağıt, Pastel ve rastgele temaların beşte biri) 27 ve 29. bölümün topu burada beyaz değil koyudur, piksel duvarların boş yerleri de açık renklidir; top her yerde seçilir. Boss mermisi ve ışını koyu kırmızı, kenar şeritleri koyu tonda çizilir. Zemin karardığında (Ejder Arenası, Karanlık ve Elektrik Kesintisi lanetleri) skor alanı açık renge geçer.
- **⚙️ Ayarlar → Renk körü dostu:** tuğla renkleri renk körlüğünde de ayırt edilen bir palete geçer ve her tuğlada kalan vuruş noktacıkları çıkar.
- **⚙️ Ayarlar → Parlama ve yanıp sönme: Azaltılmış:** müzik flaşı kapanır, hızlı yanıp sönmeler durur (ışığa duyarlıysan bunu seç).
- **⚙️ Ayarlar → Grafik kalitesi:** Otomatik (oyun takılırsa önce yalnızca çözünürlük iner, efektler kalır; yetmezse düşük kaliteye geçer ve haber verir; kısmak hiç işe yaramıyorsa, örneğin pil tasarrufu ekranı 30 FPS'e kilitlediyse, tam kaliteye döner), Yüksek ya da Düşük (yavaş cihaz). 300 topluk fırtına artık eskisinin yaklaşık iki katı hızlı çiziliyor. Ejder Arenası ve Karanlık laneti de hafifledi (altı kat yavaşlatılmış işlemcide bir karenin çizimi: arenada 70 → 40 ms, karanlıkta 84 → 58 ms).
- **⚙️ Ayarlar → Oyun hızı:** Normal / Biraz yavaş (×0,85) / Yavaş (×0,7) / Çok yavaş (×0,55). Top, boss, kapsül ve lanetler yavaşlar, raket yavaşlamaz; oyunun ortasında da değişir. Puan aynı oranda azalır (üstte 🐢 etiketi), o bölümün en iyi süresi ve Boss Koşusu süresi yazılmaz. Günlük, haftalık ve kapışmada herkes aynı hızda oynar.
- **⚙️ Ayarlar → Raket hızı:** Yavaş (×0,7) / Normal / Hızlı (×1,35) / Çok hızlı (×1,75). Klavye, oyun kolu ve dokunmatik "Kaydırarak" için geçerlidir; fare ve "Parmağı izler" raketi zaten doğrudan konuma götürür.
- **⚙️ Ayarlar → Dokunmatik: Kaydırarak:** telefonda raket parmağın altına zıplamaz, parmağın kaydığı kadar gider; ekranın her yerinden oynarsın, parmak raketi örtmez.
- **⚙️ Ayarlar → Titreşim:** patlama, can kaybı ve boss anlarında telefon (tarayıcı destekliyorsa) ya da oyun kolu titrer; sistemde "hareketi azalt" açıksa varsayılan kapalıdır.

## Sesler

Web Audio ile sentezlenir; her yüzeyin kendi sesi vardır: yan duvar (tok), tavan (tink), tuğla kırma (combo ile incelen pop), dayanıklı tuğla (clack), kırılmaz tuğla (metalik clank), patlama (güm), kapsüller, kayıp, bölüm/oyun sonu melodileri. Kaos sürümüyle: tampon (boing), falso (vızıltı), portal, SMASH, yıldırım, lazer, altın, kötü kapsül, kalkan, kara delik uğultusu ve fırlatma, ÇILGIN MOD arpeji, boss kükremesi/isabet/mermi, sersemleme. Sakin’de son topun çimenden yumuşak sekişi. Rekabetle: geri sayım, saldırı, başarım melodisi.

- **Raket sesi** (⚙️ Ayarlar → Raket sesi): 🎲 Rastgele, Pop, Bip, Lazer, Tık, Bas, Zil, Boing, Pluck, 8-bit — seçince önizleme çalar; oyunda her vuruşta küçük rastgele ton farkıyla çalar.
- **🔊 Sesler açık/kapalı** düğmesi tüm oyun seslerini susturur (`bb_muted`), seçim kalıcıdır.
- **Sınırlayıcı:** efektler ve arka plan müziği hoparlöre giderken ortak bir sınırlayıcıdan geçer; zincirleme patlamalar ve top fırtınaları müzikle üst üste binince ses cızırdamaz.

## Arka plan medyası

Araç çubuğunun altındaki **Arka plan** çubuğundan kendi dosyanı seç:

- **🎬 Video**: video oyunun arkasında oynar (tuval yarı saydam olur), sesi duyulur.
- **🎵 Müzik**: seçtiğin müzik döngüde çalar. Şarkıdan bölüm oynarken susar, koşu bitince baştan çalar.
- Sekme gizlenince ya da telefonda başka uygulamaya geçince oyunla birlikte müzik ve video da durur; dönünce kaldığı yerden sürer (çevrim içi maç dışında).
- **Ses sürgüsü** arka plan medyasının sesini ayarlar; **✕ Kapat** ikisini de kaldırır.

Tarayıcı sesi ancak ilk tıklama/tuştan sonra çalmaya izin verir; sayfaya bir kez tıklamak yeterli.

## Müzikle senkron efektler

Arka plana müzik (ya da sesli video) koyunca ses gerçek zamanlı analiz edilir (Web Audio frekans analizi): bas / orta / tiz enerjisi, **vuruş** (bas kendi ortalamasının belirgin üstüne çıkınca), **tiz vuruş** (hi-hat) ve vuruş aralıklarının ortancasından **BPM**. Analiz ses seviyesinden bağımsızdır: müziği kısınca efektler zayıflamaz. Medya çubuğunda vuruşla atan bir nokta, şarkının profil adı ve BPM'i görünür.

**Efektler:** bas vuruşunda kamera tekmesi · şok dalgası halkaları · tuğla dansı (sütun sütun zıplama + basla nefes alma, yalnızca görüntü) · ekolayzer çubukları · spektrum halkası · vuruş flaşı · renk nabzı · yıldız hızlanması (yıldızlar çizgiye döner) · ışın şovu · hi-hat'lerle parıltı yağmuru · aurora · top ve raket neon haleleri. Duvar bölgeleri de vuruşla parlar.

**Her şarkıya özel:** dosya adı + boyutundan bir tohum çıkar (şarkının renk tonu ve bir imza efekti). İlk 8 saniye dinlendikten sonra şarkının karakteri belirlenir ve kendi efekt setini alır:

| Karakter | Ne zaman | Efektler |
|---|---|---|
| Bas Fırtınası | bas ağır | kamera tekmesi, şok dalgası, tuğla dansı, ekolayzer, renk nabzı |
| Hız Treni | hızlı (≥135 BPM) ve yüksek enerji | flaş, ışın şovu, yıldız hızı, kamera tekmesi, ekolayzer |
| Kristal Yağmur | tizler parlak | parıltı yağmuru, spektrum halkası, neon hale, tuğla dansı |
| Gece Sakinliği | sakin, yavaş | aurora, neon hale, renk nabzı, spektrum halkası |
| Neon Dalga | ortalar baskın | ışın şovu, şok dalgası, spektrum halkası, neon hale, tuğla dansı |

Her profile tohumdan bir ek efekt ve bir sıfat eklenir ("Antik Bas Fırtınası · 129 BPM" gibi), aynı karakterdeki şarkılar da birbirinden ayrışır. Profil kaydedilir (`bb_song_profiles`, en çok 60 şarkı); aynı şarkı tekrar açılınca anında gelir.

**⚙️ Ayarlar → 🔊 Ses:** **Oyun müziği** Kapalı / Kısık / Normal (varsayılan kapalı): dosya gerektirmez, tarayıcıda sentezlenir; her bölümün kendi tonu, akorları ve ezgisi vardır, boss'ta hızlanır, duraklatınca ve kendi müziğin çalarken susar · Müzik efektleri **Kapalı / Hafif / Tam** (vuruş flaşı yalnızca Tam'da ve düşük yoğunlukta; ışığa duyarlıysan Hafif) · **Şarkıya özel tema** (açıkken her şarkı kendi tohumundan bir tema üretir; senin teman silinmez, müzik kapanınca geri gelir).

## Temalar ve efektler

Her tema 13 renkten oluşur (sayfa, tahta, 3 tuğla, kırılmaz, patlayan, raket, top, yazı, soluk yazı, vurgu, arka plan efekti) ve tahtayı, tuğlaları, ekranları, hatta tuvalin altındaki çubuk etiketlerini boyar. Seçim kalıcıdır (`bb_theme_cur`).

- **28 hazır tema:** Gece, Gün Batımı, Orman, Neon, Gameboy, Buz, Şeker, Klasik, Lav, Okyanus, Synthwave, Matrix, Sakura, Çöl, Uzay, Kahve, Altın, Lavanta, Vampir, Kağıt (açık), Pastel (açık), Amber, Sonbahar, Aurora, Siberpunk, Turkuaz, Gül Bahçesi, Derin Deniz. **🎨** düğmesi veya **T** ile sırayla geçilir (kayıtlı temalar da sıraya girer).
- **Sonsuz rastgele tema:** **🎲 Tema** düğmesi veya **R**. Her tema bir tohumdan üretilir (analog, üçlü, tamamlayıcı, bölünmüş, dörtlü veya tek renk şeması); yazı tahtaya karşı en az 7:1, tuğlalar en az 2.4:1 kontrastla okunaklı kalacak şekilde ayarlanır; %20'si açık zeminlidir. Her birine isim verilir ("Zümrüt Rüya #4242" gibi), aynı tohum hep aynı temayı üretir. Hazır ve rastgele her temada 1, 2, 3 vuruşluk ve kırılmaz tuğlalar birbirinden bakışta ayrılacak kadar farklı renktedir.
- **🖌️ Tema stüdyosu:** 🎨 Temalar sekmesinde tüm hazır ve kayıtlı temaların renk önizlemeli galerisi, yenilenebilir 8 rastgele öneri; ✏️ Düzenle sekmesinde 13 rengin her biri için renk seçici (canlı önizleme), tema adı, **💾 Kaydet** / **🗑 Sil** (en çok 60 kayıtlı tema, `bb_custom_themes`), **📤 Kodu al** / **📥 Yükle** ile `BB1:...` paylaşım kodu. Hazır ya da rastgele bir temayı düzenlemek onu bozmaz, kaydedince senin temana dönüşür.
- **Otomatik tema** (Ayarlar → Görünüm): her bölümde yeni rastgele tema.

## Görünüm ayarları

**⚙️ Ayarlar → Görünüm** (hepsi kalıcı, "Görünümü varsayılana döndür" ile sıfırlanır):

- **Canlı önizleme:** satırların üstünde top, iz, raket ve tuğlalar oyundaki boylarıyla oynar; seçim anında görünür. Hareket azaltma tercihi açıksa görüntü durur
- **🎁 Ödül görünümler:** 10 görünüm başarımla açılır (aşağıda 🎁 ile işaretli). Kilitli olana tıklayınca önizlemede denenir ve hangi başarımın açtığı, ne kadar kaldığı yazar. Yalnızca görünüştür, oyunu kolaylaştırmaz. Kariyer sıfırlanırsa yeniden kilitlenir
- **💰 Dükkân görünümleri:** 14 görünüm altınla alınır (aşağıda 💰 ile işaretli; fiyatlar 50–400 altın). Bunlar da önizlemede denenir. Kariyer sıfırlansa da alınanlar ve kese kalır, yedek dosyasına da girer
- **Top şekli:** Daire, Kare, Elmas, Yıldız, Halka · 🎁 Bomba (yanan fitil), Futbol topu, Gezegen (halkalı), Kaos (çevresinde dönen üç kıvılcım) · 💰 Kalp, Karpuz, Donut, Göz (gittiği yöne bakar, ara ara kırpar). Şekil topla birlikte döner (kalp ve göz dik durur); çarpışma her zaman daire. 40'tan çok top varken ödül toplar düz küre çizilir
- **Top izi:** Normal, Uzun, Gökkuşağı, Kapalı · 🎁 Mavi alev, Yıldız tozu · 💰 Konfeti, Kabarcık, Kalpler, Yıldırım. ATEŞ kapsülünün izi her görünümde aynıdır
- **Raket:** Parlak (degrade, gölge, vurgu renginde uç kapakları), Köşeli, Neon, Gökkuşağı (akan renkler) · 🎁 Lav (akan lav damarı), Buz (sarkıtlı), Altın (külçe), Kral (taçlı) · 💰 Ahşap, Şeker (kayan çizgiler), Uzay (yıldızlar, kayan yıldız), Ejder (pullu)
- **Tuğla stili:** Parlak (varsayılan: degrade gövde, cam parlaması, gölge), Düz, Yuvarlak, 3D (ışık/gölge kenarlı), Cam (yarı saydam), Neon (parlayan çerçeve) · 💰 Oyuncak (düğmeli blok), Mücevher (yontulmuş kenarlı)
- **Tuğla rengi:** Dayanıklılığa göre ya da Gökkuşağı (sıra sıra renk; dayanıklılık parlaklığa yansır)
- **Arka plan:** Yıldızlar, Kar, Kabarcık, Matrix yağmuru, Synthwave ızgara, Kapalı
- **Parçacık:** Az, Normal, Çok, Aşırı (×0.4 – ×4)

Efektler: yıldız alanı, tuğlaların bölüm başında satır satır belirmesi, her isabette tuğla/raket parlaması, raket kıvılcımları, kırılen tuğladan yükselen "+puan" yazıları, parçacıklar, dönen parçalar, top izi, mikro ekran sarsıntısı.

## Görsel cila

- **Tuğlalar** renk/stil/tür başına bir kez önceden çizilen sprite'lardır (hızlı ve keskin). Özel tuğlaların ikonları: kırılmaz = perçinli fırçalanmış metal, patlayan = fitili kıvılcım saçan bomba, elektrik = şimşek (üstünde ara ara kıvılcım yayı), altın = para + kayan parıltı, çoğaltan = ikiz top.
- **Tuğla animasyonları:** bölüm başında sıra sıra "pop" ile belirir, vuruşta esner, ara ara rastgele bir tuğlada parıltı çakar.
- **HUD:** skor/rekor (skor sayacı gerçeğe doğru tık tık işleyerek artar), combo hapı (combo arttığı an zıplar), kalan süresini çubukla gösteren efekt hapları, bölüm rozeti (boss bölümünde degrade can çubuğu), çizilmiş kalpler (tek can kalınca nabız atar). Oyun sırasında rekorunu ilk geçtiğin an 🏆 duyurusu düşer ve ses çalar.
- **Top ve raket** zemine gölge düşürür; daire top parlak küre gibi çizilir. Kapsüller parlak hap görünümünde, hafifçe süzülür.
- **Ekranlar:** menü, duraklatma, bölüm sonu ve oyun sonu degrade başlıklı kartlarda; her ekran değişiminde kart büyüyerek belirir. Skor yazıları kenarlıklı ve büyüyerek belirir; her bölüm "BÖLÜM N" duyurusuyla başlar.
- **Bildirimler** oyun sürerken bölüm rozetiyle kalpler arasında küçük durur, tuğlaları örtmez. Telefonda oynarken tuvalin dışındaki boşluğa çıkar (dik tutuşta altına, yan tutuşta soluna) ve açıklamasıyla görünür; yan tutuşta kapışırken orada rakip kartları olduğu için tuvalin üstünde kısa kalır ("🏅 İlk Tuğla"). Bölüm sonu kartı süreyi, bölümün en iyi combosunu ve kalan canı gösterir. Dik telefonda bölüm sonu, duraklatma ve oyun sonu kartları sahanın enine kadar büyür.
- **Menü:** büyük oyna düğmesinin altında kontrol noktaları, yeni oyun, yapay zekâ, altı mod kartı (🗺️ Kampanya, ☀️ Günlük, ⚔ Rekabet, 🔥 Hayatta Kalma, 👹 Boss Koşusu, 👥 İki kişilik; rekor ya da ilerlemeyle) ve zorluk durur. ☀️ Günlük kartı günün görevlerinden kaçının bittiğini yazar, günlük koşu bugün oynanmadıysa üstünde nokta yanar. Bilgisayarda ortadaki karttadır: kartın dışına tıklamak da oynatır, düğmelerin arası oynatmaz. Telefonda ekranı doldurur: düğme parmak kalkınca basar, parmakla kaydırınca sayfa kayar; dik ve kısa ekranda satırlar birlikte küçülür, araç çubuğunun ilk sırası görünür kalır.
- **Küçük tuval:** tuval 520 px'ten darsa (yan tutulan telefon, küçük pencere) menü, skor, kalpler, ipuçları ve kartlar okunur boyda çizilir.
- **HiDPI:** tuval ekranda kapladığı gerçek piksel kadar (1× – 2×) çizilir: yüksek çözünürlüklü ekranlarda bulanıklaşmaz, telefonda ekranın gösteremeyeceği pikseller boşuna çizilip pil harcamaz. Oyun duraklatılmışken ve menünün üstünde panel açıkken resim değişmediği için saniyede 60 yerine 4 kare çizilir; dokununca, tuşa basınca ya da ekran dönünce hemen tam hıza döner.
- **Okunur yazılar:** temanın soluk, vurgu ya da rozet rengi zeminde kaybolacaksa (açık temalar, Gameboy) skor, menü, kart ve panel yazıları okunana dek kendiliğinden koyulaşır ya da açılır (en az 4:1); temanın renkleri değişmez.
- **Sayfa arayüzü** temaya uyar: düğmeler, paneller, kenarlıklar ve vurgu rengi temadan gelir; tema değişince mobil tarayıcı çubuğu da (theme-color) birlikte boyanır. Paneller karartma üzerine yumuşakça büyüyerek açılır, son top bahsi kartı da öyle. Tuval pencereye sığar (genişliği hem pencere genişliğine hem yüksekliğine göre ayarlanır), tam ekran desteklenir.
- **Görsel kalite paketi:** 4 duraklı degrade + AO'lu tuğla sprite'ları, hücre AO'su, ısıl zincir renkleri (beyaz sıcak→turuncu) + kor izleri, top ışık kaynağı, kırılma şok halkaları, renk körü dostu şekil kodu ayarı.
- **Görsel cila:** kartlarda ışık süpürmesi, toplarda parıltı halesi, duvarlarda gölge + tam bevel hücreler, yıldızlarda raketi izleyen paralaks.
- **Erişilebilirlik ve dokunma:** klavye ile gezerken odaklanan öğe vurgu renginde halkayla gösterilir; sistemde "hareketi azalt" tercihi açıksa arayüz animasyonları kısılır. Düğmeler çift dokunma yakınlaştırmasına karşı korumludur; oyun alanında yanlışlıkla metin seçilmez (kod kutuları hariç).

## Kaynak kod

Bu `index.html`, proje sürümünün (`/run/media/albas/albas/brickbreaker-web`) okunaklı tek dosya derlemesidir; her bölümün başında hangi kaynak dosyadan geldiği yazar (`// js/physics.js` gibi). Değişiklikler projede yapılıp yeniden derlenir:

```
cd /run/media/albas/albas/brickbreaker-web
npm test                                                           # 44 özellik testi (başsız Chromium)
npm run release                                                    # test + derleme + bu dosyayı güncelle
```

`npm run release`, `dist/index.html` ile `dist/brickbreaker.min.html` dosyalarını üretir ve
okunaklı tek dosyayı buraya kopyalar. GitHub Actions her `main` push'unda ve pull request'te
testleri, derlemeyi ve tek dosya testini çalıştırır.

Modüller (sırayla): `core` (sabitler, renk/çizim/DOM yardımcıları) · `lang/*` (25 dilin metinleri) · `i18n` (dil seçimi, çeviri) · `themes` · `settings` (ayar tablosu; ayarlar paneli bundan üretilir) · `audio` (ses motoru + ses tablosu) · `levels` · `state` · `flow` (oyun akışı) · `effects` · `physics` (kapsül tablosu, tuğlalar, duvarlar, top, lazer, kara delik, boss) · `tunnel` (piksel duvarlar, 12–26. bölümler) · `curses` (lanetler) · `update` · `bonus` (ödül turu) · `autoplay` (yapay zekâ oyuncu) · `render` (sprite'lar, HUD, ekranlar) · `music` (medya + müzik senkronu) · `ui` (araç çubuğu, paneller, tema stüdyosu, girdi) · `career` (dereceli lig, sayaçlar, maç geçmişi, başarımlar) · `shop` (altın kesesi, dükkân) · `codex` (koleksiyon) · `ghost` (hayalet koşu) · `weekly` (haftalık tohum) · `songlevel` (şarkıdan bölüm) · `challenge` (meydan okuma, bölüm seçimi) · `campaign` (kampanya) · `bossrush` · `director` (dramaturg) · `versus` (botlar, dereceli maç, WebRTC, liderlik tablosu) · `pacts` (lanet paktı) · `lastchance` (son top bahsi) · `editor` (bölüm editörü) · `perf` (grafik kalitesi) · `sharecard` (skor kartı resmi) · `recorder` (video çekimi) · `main` (ana döngü).
