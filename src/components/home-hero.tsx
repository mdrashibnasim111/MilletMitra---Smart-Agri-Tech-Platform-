
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/language-context';
import { Button } from '@/components/ui/button';

interface HomeHeroProps {
    imageUrl?: string;
    title: string;
    description: string;
}

export function HomeHero({ imageUrl, title, description }: HomeHeroProps) {
    const { language } = useLanguage();
    const [originalTexts, setOriginalTexts] = useState({ title, description });
    const [translatedTitle, setTranslatedTitle] = useState(title);
    const [translatedDescription, setTranslatedDescription] = useState(description);
    const [isTranslating, setIsTranslating] = useState(false);

    useEffect(() => {
        setOriginalTexts({ title, description });
        setTranslatedTitle(title);
        setTranslatedDescription(description);
    }, [title, description]);

    useEffect(() => {
        async function translateText(text: string, sourceLang: string, targetLang: string) {
            if (!text || !text.trim() || sourceLang === targetLang) return text;
        
            try {
                const res = await fetch("https://libretranslate.com/translate", {
                method: "POST",
                body: JSON.stringify({ q: text, source: sourceLang, target: targetLang, format: "text" }),
                headers: { "Content-Type": "application/json" }
                });
                if (!res.ok) {
                console.error('Translation API request failed with status:', res.status);
                return text;
                }
                const data = await res.json();
                return data.translatedText || text;
            } catch (error) {
                console.error("Translation failed:", error);
                return text; 
            }
        }

        async function handleLanguageChange() {
            if (!originalTexts.title) {
                return;
            }

            if (language === 'en') {
                setTranslatedTitle(originalTexts.title);
                setTranslatedDescription(originalTexts.description);
                return;
            }

            setIsTranslating(true);
            const [newTitle, newDescription] = await Promise.all([
                translateText(originalTexts.title, 'en', language),
                translateText(originalTexts.description, 'en', language),
            ]);
            setTranslatedTitle(newTitle);
            setTranslatedDescription(newDescription);
            setIsTranslating(false);
        }

        handleLanguageChange();

    }, [language, originalTexts.title, originalTexts.description]);

    return (
        <section
            className="relative h-screen bg-cover bg-center flex flex-col justify-end"
            style={{
            backgroundImage: `linear-gradient(0deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0.1) 60%), url("${imageUrl}")`
            }}
        >
            <div className="p-6 text-white flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                    <h1 className="text-3xl font-bold">{isTranslating ? 'Translating...' : translatedTitle}</h1>
                    <p className="text-base text-gray-200">
                    {!isTranslating && translatedDescription}
                    </p>
                </div>
                <div className="flex flex-row justify-center gap-4 py-8">
                    <Button asChild className="flex-1 max-w-[180px] h-12 rounded-xl text-base font-bold">
                    <Link href="/products">
                        Explore Products
                    </Link>
                    </Button>
                    <Button asChild variant="secondary" className="flex-1 max-w-[180px] h-12 rounded-xl text-base font-bold bg-white/20 text-white backdrop-blur-sm hover:bg-white/30">
                    <Link href="/join-farmer">
                        Join as a Farmer
                    </Link>
                    </Button>
                </div>
            </div>
        </section>
    )
}
