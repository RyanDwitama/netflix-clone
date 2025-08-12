const Footer = () => {
    return (
        <>
            <div className="text-white flex flex-col items-center w-full mb-12">
                <p className="font-normal mb-3">Siap menonton? Masukkan email untuk membuat atau memulai lagi keanggotaanmu.</p>
                
                <div className="flex flex-col gap-2 sm:flex-row">
                    <input type="text" placeholder="Alamat email" className="border-1 mr-1 rounded-md p-3 w-50 sm:w-100 md:w-150" />
                    <button className="p-3 w-25">Mulai &nbsp; &gt;</button>
                </div>
            </div>
            <div className="px-20 text-gray-400 font-semibold">
                <small>Ada pertanyaan? Hubungi <a href="tel:007-803-321-8275" className="underline" target="_blank">007-803-321-8275</a></small>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-10">
                    <h4>Tanya Jawab</h4>
                    <h4>Pusat Bantuan</h4>
                    <h4>Akun</h4>
                    <h4>Pusat Media</h4>
                    <h4>Hubungan Investor</h4>
                    <h4>Lowongan Kerja</h4>
                    <h4>Tukar Kartu Hadiah</h4>
                    <h4>Beli Kartu Hadiah</h4>
                    <h4>Cara Menonton</h4>
                    <h4>Ketentuan Penggunaan</h4>
                    <h4>Privasi</h4>
                    <h4>Preferensi Cookie</h4>
                    <h4>Informasi Perusahaan</h4>
                    <h4>Hubungi Kami</h4>
                    <h4>Uji Kecepatan</h4>
                    <h4>Informasi Legal</h4>
                    <h4>Hanya di Netflix</h4>
                </div>
                
                <div className="my-10">
                    <select className="mr-2 p-1 border-1">
                    <option value="">Bahasa Indonesia</option>
                    <option value="">English</option>
                    </select>
                </div>

                <small>Netflix Indonesia</small>
                <p className="font-thin text-xs mt-10">
                    Halaman ini dilindungi oleh reCAPTCHA Google untuk memastikan kamu bukan bot.&nbsp;
                    <span className="text-blue-500 underline">Pelajari Selengkapnya.</span>
                </p>
            </div>
        </>
    )
}

export default Footer;