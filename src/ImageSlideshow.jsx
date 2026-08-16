import React, { useState, useEffect } from 'react';

export default function ImageSlideshow() {
  const [images, setImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(1);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map((file) => URL.createObjectURL(file));
    setImages((prev) => [...prev, ...newImages]);
    setIsPlaying(false);
    setCurrentIndex(0);
  };

  useEffect(() => {
    let interval;
    if (isPlaying && images.length > 0) {
      interval = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
      }, duration * 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, images.length, duration]);

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentIndex(0);
  };

  const handleClear = () => {
    setIsPlaying(false);
    setImages([]);
    setCurrentIndex(0);
  };

  const currentImage = images[currentIndex];

  return (
    <div className='max-w-6xl mx-auto p-8 bg-slate-900 text-white rounded-2xl shadow-2xl mt-10'>
      <h2 className='text-3xl font-bold mb-6 text-center text-blue-400'>Generator Slideshow / Film din Fotografii</h2>

      <div className='mb-6'>
        <label className='block w-full p-8 border-2 border-dashed border-slate-600 rounded-xl text-center cursor-pointer hover:border-blue-500 bg-slate-800/50 transition'>
          <span className='text-slate-200 text-lg font-medium'>Click sau trage pozele aici pentru a le încărca</span>
          <input type='file' multiple accept='image/*' onChange={handleImageUpload} className='hidden' />
        </label>
      </div>

      {currentImage ? (
        <div className='space-y-6'>
          <div className='relative w-full h-[750px] bg-black rounded-xl overflow-hidden shadow-inner flex items-center justify-center isolate'>
            <img src={currentImage} alt='' className='absolute inset-0 w-full h-full object-cover scale-110 blur-3xl opacity-60' />

            <img
              src={currentImage}
              alt={`Slide ${currentIndex + 1}`}
              className='relative z-10 w-full h-full object-cover transition-opacity duration-300'
            />

            <div className='absolute bottom-4 left-4 bg-black/60 px-4 py-2 rounded-lg text-sm tracking-wide z-20'>
              Imagine {currentIndex + 1} / {images.length}
            </div>
          </div>

          {/* Panou de Control */}
          <div className='flex flex-wrap items-center justify-between gap-4 bg-slate-800 p-6 rounded-xl'>
            <div className='flex items-center gap-3'>
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className='px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-medium text-lg transition shadow'
              >
                {isPlaying ? 'Pauză' : 'Redă Film'}
              </button>
              <button onClick={handleReset} className='px-5 py-3 bg-slate-700 hover:bg-slate-600 rounded-xl font-medium transition'>
                La Început
              </button>
              <button onClick={handleClear} className='px-5 py-3 bg-red-600/80 hover:bg-red-600 rounded-xl font-medium transition'>
                Șterge Tot
              </button>
            </div>

            <div className='flex items-center gap-4'>
              <span className='text-base text-slate-300'>
                Viteză: <strong className='text-white'>{duration}s</strong> / cadru
              </span>
              <input
                type='range'
                min='0.2'
                max='3'
                step='0.2'
                value={duration}
                onChange={(e) => setDuration(parseFloat(e.target.value))}
                className='accent-blue-500 cursor-pointer w-32 h-2'
              />
            </div>
          </div>
        </div>
      ) : (
        <div className='text-center text-slate-500 py-20 border border-slate-800 rounded-xl text-lg'>
          Nicio poză încărcată momentan. Adaugă câteva imagini pentru a începe!
        </div>
      )}
    </div>
  );
}
