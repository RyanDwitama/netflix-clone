import { useState } from "react";

const TanyaJawab: React.FC<{ index: number }> = ({ index }) => {
    const [hidden, setHidden] = useState<boolean>(true);

    const handleTanya = () => {
        setHidden(!hidden);
    };

    const pertanyaan: string[] = [
        "Apa itu Netflix?",
        "Berapa biaya berlangganan Netflix?",
        "Di mana saya bisa menonton?",
        "Bagaimana cara membatalkannya?",
        "Apa yang bisa ditonton di Netflix?",
        "Apakah Netflix sesuai bagi anak-anak?",
    ];

    const jawaban: string[][] = [
        ["Netflix adalah layanan streaming yang menawarkan berbagai acara TV pemenang penghargaan, film, anime, dokumenter, dan banyak lagi di ribuan perangkat yang terhubung ke Internet.", "Kamu bisa menonton sepuasnya, kapan pun kamu mau, tanpa satu iklan pun – semuanya dengan satu harga bulanan yang murah. Selalu ada tontonan baru dan acara TV serta film baru yang ditambahkan setiap minggu!"],
        ["Tonton Netflix di smartphone, tablet, Smart TV, laptop, atau perangkat streaming-mu, semuanya dengan satu harga bulanan tetap Rentang harga mulai dari Rp54.000 hingga Rp186.000 per bulan. Tanpa biaya ekstra, tanpa kontrak."],
        ["Tonton di mana pun, kapan pun. Masuk ke akun Netflix-mu untuk menonton langsung di netflix.com dari komputer pribadi atau di perangkat yang terhubung ke Internet dan mendukung aplikasi Netflix, termasuk smart TV, smartphone, tablet, pemutar media streaming, dan konsol game.", "Kamu juga bisa men-download acara favoritmu dengan aplikasi iOS atau Android. Gunakan download untuk menonton saat kamu di perjalanan dan tidak punya koneksi Internet. Bawa Netflix ke mana saja."],
        ["Netflix fleksibel. Tanpa kontrak menyebalkan dan tanpa komitmen. Kamu dapat dengan mudah membatalkan akunmu secara online dengan dua kali klik. Tanpa biaya pembatalan – mulai atau hentikan akunmu kapan pun."],
        ["Netflix memiliki pustaka lengkap yang berisi film panjang, film dokumenter, acara TV, anime, Netflix original pemenang penghargaan, dan lebih banyak lagi. Tonton sepuasnya, kapan pun kamu mau."],
        ["Pengalaman Netflix Anak disertakan dalam keanggotaan agar kamu punya kontrol orang tua saat anak-anak menikmati acara TV dan film untuk keluarga di rumah.","Profil anak dilengkapi kontrol orang tua yang dilindungi PIN sehingga kamu bisa membatasi rating usia konten yang bisa ditonton anak dan memblokir judul tertentu yang tidak boleh ditonton anak-anak."]
    ];

    return (
        <>
            <button onClick={handleTanya} className="mt-1 ml-0 mb-1 rounded-none bg-gray-900 p-4 w-full text-left flex flex-row justify-between cursor-pointer items-center hover:bg-gray-600 duration-300">
                <span className="bg-transparent p-0 font-semibold">{pertanyaan[index]}</span>
                <span className="right-0 text-5xl font-thin">{hidden ? "+" : "X"}</span>
            </button>

            <div className="p-4 bg-gray-900 ease-in-out duration-300" style={{ display: hidden ? "none" : "" }}>
                {jawaban[index].map((jawab, theKey) => (
                    <div key={theKey}>
                        {theKey === 0 ? "" : <br />}
                        <p className="font-semibold">{jawab}</p>
                    </div>
                ))}
            </div>
        </>
    )
}

export default TanyaJawab;