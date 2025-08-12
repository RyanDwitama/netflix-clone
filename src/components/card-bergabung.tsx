const CardBergabung: React.FC<{ index: number }> = ({ index }) => {
    const titles: string[] = [
        "Nikmati di TV-mu",
        "Download acara TV untuk menontonnya secara offline",
        "Tonton di mana pun",
        "Buat profil untuk anak"
    ]

    const descriptions: string[] = [
        "Tonton di Smart TV, Playstation, Xbox, Chromecast, Apple TV, pemutar Blu-ray, dan banyak lagi.",
        "Simpan favoritmu dengan mudah agar selalu ada acara TV dan film yang bisa ditonton.",
        "Streaming film dan acara TV tak terbatas di ponsel, tablet, laptop, dan TV-mu.",
        "Kirim anak-anak untuk bertualang bersama karakter favorit di dunia yang dibuat khusus untuk mereka — gratis dengan keanggotaanmu.",
    ]

    return (
        <div className="w-full bg-linear-to-br from-blue-950 via-purple-950 to-red-950 rounded-lg p-4">
            <p className="letter-space leading">{titles[index]}</p>

            <small className="font-thin text-sm">{descriptions[index]}</small>
        </div>
    )
}

export default CardBergabung;