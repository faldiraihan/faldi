//  Berisi perintah agar kode javascriptnya baru berjalan setelah halaman htmlnya selesai dimuat 
        document.addEventListener('DOMContentLoaded', function() {
            
            //  mengambil dari halaman htmlnya
            const display = document.getElementById('display');
            const statusImage = document.getElementById('statusImage');
            const buttons = document.querySelectorAll('.btn-calc');

            //  tempat untuk menyimpan link gambar status
            //  URL imgNormal diubah ke versi light mode
            const imgNormal = 'https://placehold.co/400x100/E5E7EB/374151?text=Kalkulator';
            const imgSuccess = 'https://placehold.co/400x100/16A34A/FFFFFF?text=Sukses!';
            const imgError = 'https://placehold.co/400x100/DC2626/FFFFFF?text=Error!';

            /**
              mengganti gambar status 
             */
            function changeImage(state) {
                if (state === 'success') {
                    statusImage.src = imgSuccess;
                    statusImage.alt = "Perhitungan Sukses";
                } else if (state === 'error') {
                    statusImage.src = imgError;
                    statusImage.alt = "Error Perhitungan";
                } else {
                    //  menggembalikan gambar status 
                    statusImage.src = imgNormal;
                    statusImage.alt = "Status Kalkulator";
                }
            }

            /**
              membersihkan layar kalkulator
             */
            function clearDisplay() {
                display.value = '';
                changeImage('normal'); // Memanggil function untuk merubah gambar
            }

            /**
              menghapus satu karakter terahkir
             */
            function deleteLastChar() {
                display.value = display.value.slice(0, -1);
            }

            /**
              menambahkan angka ke layar
             */
            function appendToDisplay(value) {
                display.value += value;
            }

            /**
              menghitung hasil saat tombol "=" di tekan 
             */
            function calculateResult() {
                //  kalau "=" saat layar kosong akan muncul gambar error dan pesannya kosong 
                if (display.value === '') {
                    changeImage('error');
                    display.value = 'Kosong!';
                    //  akan otomatis membersihkan layar setelah 1,5 detik
                    setTimeout(clearDisplay, 1500);
                    return;
                }

                try {
                    //  membaca teks dilayar dan menjalankannya sebagai kode matematika 
                    let result = eval(display.value
                        .replace(/%/g, '/100') //  mengganti simbol persen menjadi /100 
                    ); 
                    
                    // mengecek apakah hasilnya adalah angka valid
                    if (isFinite(result)) {
                        display.value = result;
                        changeImage('success'); //  memperlihatkan gambar sukses
                    
                    } else {
                        //  Ini akan ditangkap oleh blok catch di bawah
                        throw new Error("Hasil tidak valid (Infinite atau NaN)");
                    }

                } catch (error) {
                    console.error("Error kalkulasi:", error);
                    display.value = 'Error';
                    changeImage('error'); //  memperlihatkan gambar status error 
                    setTimeout(clearDisplay, 1500);
                }
            }


            //  membaca setiap tombol kalkulator 
            buttons.forEach(button => {
                button.addEventListener('click', () => {
                    const value = button.getAttribute('data-value');

                    //  menentukan apa yang akan dilakukan dari tombol yang di klik
                    switch(value) {
                        case 'C':
                            //  tombol yang diklik akaan membersihkan layar 
                            clearDisplay();
                            break;
                        case 'DEL':
                            //  tombol yang di klik akan menghapus karakter terahkir
                            deleteLastChar();
                            break;
                        case '=':
                            //  tombol yang di klik akan menghitung hasilnya 
                            calculateResult();
                            break;
                        default:
                            //  memeriksa status hasil sebelumnya dan memanggil function untuk menambah angka yang baru ditekan ke layar 
                            if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                                clearDisplay();
                            }
                            appendToDisplay(value);
                            break;
                    }
                });
            });

            //  mendeteksi apakah ada tombol keyboard yang ditekan agar kalkulator bisa dipakai dengan keyboard 
            document.addEventListener('keydown', (e) => {
                const key = e.key;

                if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
                    if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                        clearDisplay();
                    }
                    appendToDisplay(key);
                    e.preventDefault();
                } else if (key === 'Enter' || key === '=') {
                    calculateResult();
                    e.preventDefault();
                } else if (key === 'Backspace') {
                    deleteLastChar();
                    e.preventDefault();
                } else if (key === 'Escape' || key.toLowerCase() === 'c') {
                    clearDisplay();
                    e.preventDefault();
                }
            });

        });