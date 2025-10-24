
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRightLeft } from 'lucide-react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { useLanguage } from '@/context/language-context';

const supportedLanguages = [
    { value: 'en', label: 'English' },
    { value: 'hi', label: 'Hindi' },
    { value: 'es', label: 'Spanish' },
    { value: 'fr', label: 'French' },
    { value: 'de', 'label': 'German' },
    { value: 'mr', 'label': 'Marathi' },
    { value: 'ta', 'label': 'Tamil' },
    { value: 'te', 'label': 'Telugu' },
    { value: 'kn', 'label': 'Kannada' },
    { value: 'pa', 'label': 'Punjabi' },
];

export default function TranslatorPage() {
  const { language: globalLanguage, setLanguage: setGlobalLanguage } = useLanguage();
  const [inputText, setInputText] = useState('');
  const [sourceLang, setSourceLang] = useState('en');
  const [targetLang, setTargetLang] = useState(globalLanguage);
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setTargetLang(globalLanguage);
  }, [globalLanguage]);

  const handleTranslate = async () => {
    if (!inputText.trim()) {
      setResult("⚠️ Please enter text to translate.");
      return;
    }

    setIsLoading(true);
    setResult("Translating... ⏳");

    try {
      const res = await fetch("https://libretranslate.com/translate", {
        method: "POST",
        body: JSON.stringify({
          q: inputText,
          source: sourceLang,
          target: targetLang,
          format: "text"
        }),
        headers: { "Content-Type": "application/json" }
      });

      if (!res.ok) {
        throw new Error(`API request failed with status ${res.status}`);
      }

      const data = await res.json();
      setResult(data.translatedText || "No translation found.");
    } catch (err: any) {
      setResult("❌ Error: Could not fetch translation. Please try again.");
      console.error(err);
    } finally {
        setIsLoading(false);
    }
  };

  const swapLanguages = () => {
    const temp = sourceLang;
    setSourceLang(targetLang);
    setTargetLang(temp);
    // Also update global language if it's part of the swap
    setGlobalLanguage(temp);
  }

  const handleTargetLangChange = (lang: string) => {
    setTargetLang(lang);
    setGlobalLanguage(lang);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto py-8 md:py-12">
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="text-2xl font-bold font-headline">🌍 Free Language Translator</CardTitle>
            <CardDescription>Translate text between supported languages.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="inputText">Enter text to translate</Label>
              <Textarea 
                id="inputText" 
                placeholder="Enter text..." 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="min-h-[120px]"
              />
            </div>
            <div className="flex items-center gap-4">
              <div className="flex-1 space-y-2">
                <Label htmlFor="sourceLang">From</Label>
                <Select value={sourceLang} onValueChange={setSourceLang}>
                  <SelectTrigger id="sourceLang">
                    <SelectValue placeholder="Select language" />
                  </SelectTrigger>
                  <SelectContent>
                    {supportedLanguages.map(lang => (
                      <SelectItem key={`source-${lang.value}`} value={lang.value}>{lang.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button variant="ghost" size="icon" onClick={swapLanguages} className="mt-8">
                  <ArrowRightLeft className="h-5 w-5 text-muted-foreground" />
              </Button>

              <div className="flex-1 space-y-2">
                <Label htmlFor="targetLang">To</Label>
                <Select value={targetLang} onValueChange={handleTargetLangChange}>
                  <SelectTrigger id="targetLang">
                    <SelectValue placeholder="Select language" />
                  </SelectTrigger>
                  <SelectContent>
                    {supportedLanguages.map(lang => (
                      <SelectItem key={`target-${lang.value}`} value={lang.value}>{lang.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {result && (
              <div className="pt-4">
                 <Label>Translation Result</Label>
                <div className="mt-2 p-4 border rounded-md bg-muted min-h-[120px]">
                  <p className="text-sm font-medium">{result}</p>
                </div>
              </div>
            )}
          </CardContent>
          <CardFooter>
            <Button onClick={handleTranslate} disabled={isLoading} className="w-full">
              {isLoading ? 'Translating...' : 'Translate'}
            </Button>
          </CardFooter>
        </Card>
      </main>
      <Footer />
    </div>
  );
}

    