const Header = () => {
    return (
        <div className="bg-gray-950 flex flex-col p-4 text-white shadow-[0_35px_300px_-100px_rgba(0,0,0,0.1)] shadow-red-500">
            <div className="flex flex-row justify-between mx-5">
                <span className="text-red-500 font-bold text-4xl">NETFLIX</span>
                <div>
                    <select className="mr-2 p-1 border-1">
                    <option value="">Bahasa Indonesia</option>
                    <option value="">English</option>
                    </select>
                    <button> Masuk</button>
                </div>
            </div>

            <div className="mx-auto w-100 text-center my-[100px]">
                <p className="font-bold text-3xl">
                    Film, acara TV tak terbatas, dan banyak lagi
                </p>
                
                <p className="mb-2">
                    Harga mulai dari Rp54.000. Batalkan kapan pun.
                </p>

                <p className="mb-4">
                    Siap menonton? Masukkan email untuk membuat atau memulai lagi keanggotaanmu.
                </p>

                <input type="text" className="border-1 p-3 rounded-md" placeholder="Alamat email" />
                <button className="p-[13px]">Mulai &nbsp; &gt;</button>
            </div>
        </div>
    )
}

export default Header;