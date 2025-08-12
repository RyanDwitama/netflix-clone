'use client'

import { useState } from 'react'
import { Dialog, DialogBackdrop, DialogPanel } from '@headlessui/react'

const Modal: React.FC<{ movie: any, index: number }> = ({ movie, index }) => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setOpen(true)}
        className="rounded-md bg-gray-950/5 px-2.5 py-1.5 text-sm font-semibold text-gray-900 hover:bg-gray-950/10 relative p-0 ml-0 hover:cursor-pointer">
          <img className="hover:scale-90 duration-300 w-32 h-48 object-cover object-center rounded-md" src={`https://image.tmdb.org/t/p/w400/${movie.backdrop_path}`} alt={`${movie.original_title}`} />
          <div className="absolute bottom-5 text-6xl text-black text-shadow-lg/100 text-shadow-white font-bold">{index + 1}</div>
      </button>

      <Dialog open={open} onClose={setOpen} className="relative z-10">
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-gray-500/75 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
          />

        <div className="fixed inset-0 z-10 w-full overflow-y-auto">
          <div className="flex min-h-full w-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
            <DialogPanel
              transition
              className="relative transform overflow-hidden rounded-lg bg-gray-800 text-left shadow-xl transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg data-closed:sm:translate-y-0 data-closed:sm:scale-90"
            >
            <img src={`https://image.tmdb.org/t/p/w500/${movie.backdrop_path}`} alt={movie.title} className='w-full mask-b-from-35 relative'/>
              <div className="bg-gray-800 px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                  <div className="text-5xl font-semibold text-white absolute top-0">
                    {movie.title}
                  </div>
                  <div className="text-md font-semibold absolute bottom-15 text-justify mr-5">
                    {movie.overview.length > 100 ? `${movie.overview.slice(0, 270)}...` : movie.overview}
                  </div>
              </div>
              <div className="bg-gray-800 px-4 py-3 sm:flex sm:px-6 text-white">
                <button className='px-4 py-2'>Mulai &nbsp; &gt;</button>
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </div>
  )
}

export default Modal;