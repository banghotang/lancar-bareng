// Bank soal. Tambahkan soal baru di sini.
// pilih : {tanya, gambar?, jawab, opsi[]}   (opsi sudah termasuk jawaban)
// susun : {tanya, gambar, bagian[]}         (urutan bagian = jawaban benar)
const P = (tanya, jawab, salah, gambar = '') => ({tipe:'pilih', tanya, jawab, opsi:[jawab, ...salah], gambar});
const S = (tanya, gambar, bagian) => ({tipe:'susun', tanya, gambar, bagian});

const BACA = {
  1: [
    P('Gambar apa ini?','bola',['bolu','boto'],'⚽'),
    P('Gambar apa ini?','buku',['baku','kuku'],'📘'),
    P('Gambar apa ini?','sapi',['sapu','padi'],'🐄'),
    P('Gambar apa ini?','topi',['kopi','tapi'],'🧢'),
    P('Huruf awalnya apa?','i',['a','u'],'🐟'),
    S('Susun suku katanya','🐓',['a','yam']),
    S('Susun suku katanya','🍎',['a','pel']),
    S('Susun suku katanya','🚲',['se','pe','da']),
  ],
  2: [
    S('Susun menjadi kalimat','🍚',['Ibu','memasak','nasi']),
    S('Susun menjadi kalimat','📖',['Adik','membaca','buku']),
    S('Susun menjadi kalimat','🐈',['Kucing','itu','minum','susu']),
    P('Ayah ... koran.','membaca',['memakan','meminum'],'📰'),
    P('Kami ... gigi setiap pagi.','menyikat',['menyiram','menyapu'],'🪥'),
    P('Burung terbang di ...','langit',['laut','lemari'],'🐦'),
    P('Lawan kata "besar" adalah ...','kecil',['tinggi','berat'],'🐘'),
    P('Kata mana yang ditulis benar?','bunga',['bungga','buga'],'🌸'),
  ],
  3: [
    P('Dina menanam cabai. Setiap pagi ia menyiramnya. Apa yang ditanam Dina?','cabai',['tomat','bunga'],'🌶️'),
    P('Budi lupa membawa payung. Ia pulang dengan baju basah. Mengapa bajunya basah?','kehujanan',['berkeringat saat tidur','mencuci piring'],'🌧️'),
    P('Sinta menabung agar bisa membeli sepatu. Untuk apa Sinta menabung?','membeli sepatu',['membeli tas','membeli buku'],'👟'),
    P('Raka bangun kesiangan, lalu berlari ke sekolah. Mengapa Raka berlari?','takut terlambat',['sedang lomba','dikejar kucing'],'🏫'),
    P('Lala membagi dua rotinya dengan teman yang lapar. Sifat Lala adalah ...','suka berbagi',['pemarah','pemalas'],'🍞'),
    P('Persamaan kata "pandai" adalah ...','pintar',['malas','pelan'],'🎓'),
    S('Susun menjadi kalimat','🌳',['Kami','menanam','pohon','di','halaman']),
    S('Susun menjadi kalimat','🧹',['Setiap','Minggu','kami','membersihkan','rumah']),
  ],
};

const PANDUAN = {
  baca: 'Tunjuk tiap suku kata atau kata, baca bersama, lalu biarkan anak mengulang sendiri. Tanyakan: "Tadi ceritanya tentang apa?"',
  hitung: 'Pakai benda nyata seperti sendok atau kancing. Minta anak menjelaskan caranya, bukan hanya jawabannya.',
};
