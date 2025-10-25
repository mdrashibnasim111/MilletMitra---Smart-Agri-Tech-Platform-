
'use client';

import React from 'react';
import useEmblaCarousel from 'embla-carousel-react';

const recommendations = [
    {
        title: "Drought-Resistant Millet Seeds",
        description: "Based on your recent purchases of similar climate-adaptive crops.",
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBV7_xZaSlS8k-5MLCOOscg_kULzJcgxKZM8QoqYIiGa3BAM9En4caxdvndVOcbBB4riBIolt_VAy-rmDqZIsVs5D8ZTHiYETWQnLnSUKHHC5wD8KG_FxZdXjvg8AQ2x7SUuFLHS-emET0U4Gpe2MCPEAuicOIh44_S8NX0Ey8AUH4gs-jHbgpHcd2Fpiyjuggb0noypyt7QBCtPZgqEaxbPEj6YhcauqiUUuz0TMwfPKuRSrcr7SPImkVSVdaPqOxsEx2QXMEEJrg",
        alt: "Field of millet under a blue sky"
    },
    {
        title: "Organic Pest Control",
        description: "Because you've shown interest in sustainable farming practices.",
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuD0K1fkXW3eKLIt8RbYjjDGaW5U4nFwBOaxp-tzpM8jfbkPCVc3kAqXJFTfR-b5vbtrDaumb5fn_L4ZkiLe95f-RV90A3ineblGArvuFFj10Ca1bkiPxM0aUamn56JqAfy1pv77sOWMvJqLnqG5p3owyCMhM0RUeGC0dFAXUJHD27oz1ULZEAfgOt_RH3lQHQIc1ofsrLvHBXx4kzXeMziL7sS29PoooTuk_wezfFOl97ozc6GIz7Mpsn62ce86f57e_xcNDKdEUsU",
        alt: "Ladybug on a green leaf"
    },
    {
        title: "High-Efficiency Fertilizer",
        description: "Boost your yield. Pairs well with your current crop rotation.",
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBiJLrxiuZzzjntmuXmB5krsW0r4R5F1f6dMe9MoOm1hGeUfDooc9HAkoQO6JYNTV3c6L0DWdHrJc6kL_1rCQPKJuzJJQCFf0joFXoFw7xMtmC03Yyqu---ijCaNG5ENRAR99h0XsRVT7McxopJLjwIWnh5mzpfs1cp2djTUK4t3jQorNOoGYQu-Ywd1r6bt5F_floNHkXR8fWbFebsHPuJ4VDh1A42n_2cf7Z8f26S6CP91UoAp88xKYK5HA_EHJLh85O9RgT9W1U",
        alt: "Tractor in a field"
    }
]

export function RecommendationCarousel() {
  const [emblaRef] = useEmblaCarousel({ loop: false, align: 'start' });

  return (
    <div className="relative w-full">
        <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex space-x-4 p-1">
                {recommendations.map((rec, index) => (
                    <div key={index} className="flex-shrink-0 w-[85%]">
                        <div className="flex flex-col items-stretch justify-start rounded-xl shadow-sm bg-card overflow-hidden">
                            <div 
                                className="w-full bg-center bg-no-repeat aspect-video bg-cover" 
                                aria-label={rec.alt}
                                style={{ backgroundImage: `url("${rec.imageUrl}")` }}>
                            </div>
                            <div className="flex w-full min-w-0 grow flex-col items-stretch justify-center gap-2 p-4">
                                <p className="text-foreground text-lg font-bold leading-tight tracking-[-0.015em]">{rec.title}</p>
                                <p className="text-muted-foreground text-base font-normal leading-normal">{rec.description}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
  );
}
