import CardBergabung from "./card-bergabung";
import TanyaJawab from "./tanya-jawab"
import MovieList from "./movie-list";

const Main: React.FC = () => {
    return (
        <>
            <div className="py-7 px-20 bg-black text-white">
                <p className="mb-2">Sedang Tren Sekarang</p>

                <MovieList />
                
                <p className="mb-2">Alasan Lainnya untuk Bergabung</p>

                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-1 lg:gap-2 mb-10">
                    <CardBergabung index={0}/>
                    <CardBergabung index={1}/>
                    <CardBergabung index={2}/>
                    <CardBergabung index={3}/>
                </div>

                <p className="mb-2">Tanya Jawab Umum</p>
                
                <>
                    <TanyaJawab index={0} />
                    <TanyaJawab index={1} />
                    <TanyaJawab index={2} />
                    <TanyaJawab index={3} />
                    <TanyaJawab index={4} />
                    <TanyaJawab index={5} />
                </>
            </div>
        </>
    )
}

export default Main;