import React, { useState, useRef, useEffect } from 'react';
import { TipContent } from '../tips';

interface TipSwiperProps {
    tips: TipContent[];
    onDismiss: (tipIds: number[]) => void;
}

export const Tip: React.FC<TipSwiperProps> = ({ tips, onDismiss }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isDismissing, setIsDismissing] = useState(false);
    const swiperRef = useRef<HTMLDivElement>(null);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const componentKey = tips.map(t => t.id).join('-');

    useEffect(() => {
        // Reset index if the set of tips changes
        setCurrentIndex(0);
        if (swiperRef.current) {
            swiperRef.current.scrollLeft = 0;
        }
    }, [componentKey]);

    useEffect(() => {
        const swiper = swiperRef.current;
        if (!swiper) return;

        const handleScroll = () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            timeoutRef.current = setTimeout(() => {
                if (swiper) {
                    const newIndex = Math.round(swiper.scrollLeft / swiper.offsetWidth);
                    setCurrentIndex(newIndex);
                }
            }, 100);
        };

        swiper.addEventListener('scroll', handleScroll, { passive: true });
        return () => {
            swiper.removeEventListener('scroll', handleScroll);
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
        };
    }, []);

    if (tips.length === 0) {
        return null;
    }
    
    const handleDismiss = () => {
        setIsDismissing(true);
        setTimeout(() => {
            onDismiss(tips.map(tip => tip.id));
        }, 300); // Match animation duration
    };

    const scrollToTip = (index: number) => {
        swiperRef.current?.scrollTo({
            left: swiperRef.current.offsetWidth * index,
            behavior: 'smooth'
        });
        setCurrentIndex(index);
    };
    
    const handlePrev = () => scrollToTip(Math.max(0, currentIndex - 1));
    const handleNext = () => scrollToTip(Math.min(tips.length - 1, currentIndex + 1));
    
    return (
        <div 
            key={componentKey} 
            className={`tip-swiper-container ${isDismissing ? 'is-dismissing' : ''}`}
            role="region" 
            aria-label="Pro Tips Carousel"
        >
            <style>{`
                @keyframes fadeInSlideDown {
                    from { opacity: 0; transform: translateY(-10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes fadeOutSlideUp {
                    from { opacity: 1; transform: translateY(0); }
                    to { opacity: 0; transform: translateY(-10px); }
                }
                .tip-swiper-container {
                    animation: fadeInSlideDown 0.4s ease-out forwards;
                }
                .tip-swiper-container.is-dismissing {
                    animation: fadeOutSlideUp 0.3s ease-in forwards;
                }
                .tip-slide {
                    flex: 0 0 100%;
                    scroll-snap-align: start;
                }
                .no-scrollbar::-webkit-scrollbar { display: none; }
                .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
            `}</style>
             <div className="relative bg-cyan-100/50 dark:bg-cyan-900/30 border-l-4 border-cyan-500 p-4 rounded-r-lg shadow-sm">
                <div className="flex">
                     <div className="shrink-0 pt-1">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-cyan-500 mr-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                     </div>
                    <div className="flex-1 overflow-hidden">
                        <p className="font-bold text-sm text-cyan-800 dark:text-cyan-200">Pro Tip ({currentIndex + 1}/{tips.length})</p>
                        <div ref={swiperRef} className="flex overflow-x-auto scroll-smooth snap-x snap-mandatory no-scrollbar">
                            {tips.map(tip => (
                                <div key={tip.id} className="tip-slide pr-4">
                                    <p className="text-sm text-cyan-800 dark:text-cyan-200">{tip.content}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-center mt-3 space-x-4">
                    <button onClick={handlePrev} disabled={currentIndex === 0} className="disabled:opacity-25 disabled:cursor-not-allowed p-1" aria-label="Previous tip">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-cyan-700 dark:text-cyan-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                    </button>
                    <div className="flex space-x-1.5">
                        {tips.map((_, index) => (
                            <button key={index} onClick={() => scrollToTip(index)} className={`h-2 w-2 rounded-full transition-colors ${currentIndex === index ? 'bg-cyan-500' : 'bg-cyan-300 dark:bg-cyan-700'}`} aria-label={`Go to tip ${index + 1}`}></button>
                        ))}
                    </div>
                    <button onClick={handleNext} disabled={currentIndex === tips.length - 1} className="disabled:opacity-25 disabled:cursor-not-allowed p-1" aria-label="Next tip">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-cyan-700 dark:text-cyan-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                    </button>
                </div>
                
                <button
                    onClick={handleDismiss}
                    aria-label="Dismiss tips"
                    className="absolute top-2 right-2 p-1 rounded-full text-cyan-700 dark:text-cyan-300 hover:bg-cyan-200 dark:hover:bg-cyan-800/50 transition-colors"
                >
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
            </div>
        </div>
    );
};