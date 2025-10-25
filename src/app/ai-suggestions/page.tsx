
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { RecommendationCarousel } from '@/components/ai/recommendation-carousel';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';


function PricePredictionChart() {
    return (
        <div className="relative h-48 w-full">
            <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 300 150">
                <path d="M 0 120 C 50 80, 100 130, 150 100 S 250 40, 300 60" fill="none" stroke="#8B5DFF" strokeWidth="2"></path>
                <path className="opacity-30" d="M 0 100 C 50 130, 100 70, 150 90 S 250 110, 300 80" fill="none" stroke="#563A9C" strokeWidth="2"></path>
            </svg>
            <div className="absolute w-full h-full top-0 left-0 flex flex-col justify-between text-xs text-foreground/50 dark:text-background/50">
                <div className="border-b border-dashed border-foreground/20 dark:border-background/20"></div>
                <div className="border-b border-dashed border-foreground/20 dark:border-background/20"></div>
                <div className="border-b border-dashed border-foreground/20 dark:border-background/20"></div>
                <div></div>
            </div>
        </div>
    );
}

export default function AiSuggestionsPage() {
    const [showDiagnosisResult, setShowDiagnosisResult] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <div className="flex-grow space-y-4">
            <section className="bg-card p-4 shadow-sm">
                <div className="flex items-center gap-2 pb-3">
                    <span className="material-symbols-outlined text-accent">trending_up</span>
                    <h2 className="text-foreground text-[22px] font-bold leading-tight tracking-[-0.015em]">Market Price Predictions</h2>
                </div>
                <div className="flex justify-start items-center mb-4 p-1 bg-muted rounded-lg">
                    <button className="flex-1 text-center py-1.5 px-3 rounded-md text-sm font-medium bg-primary text-primary-foreground">Predicted</button>
                    <button className="flex-1 text-center py-1.5 px-3 rounded-md text-sm font-medium text-muted-foreground">Historical</button>
                </div>

                <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
                    <div className="flex gap-2 flex-wrap items-center">
                         <Select defaultValue="foxtail">
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Select Millet" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="foxtail">Foxtail Millet</SelectItem>
                                <SelectItem value="pearl">Pearl Millet</SelectItem>
                                <SelectItem value="finger">Finger Millet</SelectItem>
                            </SelectContent>
                        </Select>
                        <button className="flex items-center gap-1.5 text-sm font-medium text-primary">
                            <span className="material-symbols-outlined text-base">add</span>
                            <span>Add Millet</span>
                        </button>
                    </div>
                    <Select>
                        <SelectTrigger className="w-auto">
                            <SelectValue placeholder="Next 30 days" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="30">Next 30 days</SelectItem>
                            <SelectItem value="180">Next 6 months</SelectItem>
                            <SelectItem value="365">Next 12 months</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <PricePredictionChart />

                <div className="mt-4 space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                        <div className="w-3 h-3 rounded-full bg-primary"></div>
                        <span className="font-medium text-foreground">Foxtail Millet:</span>
                        <span className="text-muted-foreground">Slight increase expected.</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                        <div className="w-3 h-3 rounded-full bg-accent"></div>
                        <span className="font-medium text-foreground">Pearl Millet:</span>
                        <span className="text-muted-foreground">Stable outlook.</span>
                    </div>
                </div>
            </section>

             <div className="p-4 flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-secondary-foreground">lightbulb</span>
                        <h2 className="text-foreground text-[22px] font-bold leading-tight tracking-[-0.015em]">Recommended For You</h2>
                    </div>
                    <RecommendationCarousel />
                </div>
                
                <div className="flex flex-col gap-2">
                     <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-secondary-foreground">camera_alt</span>
                        <h2 className="text-foreground text-[22px] font-bold leading-tight tracking-[-0.015em]">Diagnose Your Crop</h2>
                    </div>
                     <div className="bg-card rounded-xl shadow-sm p-4 text-center">
                        <div className="flex flex-col items-center justify-center border-2 border-dashed border-border rounded-xl p-8 space-y-4">
                            <span className="material-symbols-outlined text-5xl text-muted-foreground">upload_file</span>
                            <p className="text-muted-foreground">Upload a photo of the affected plant leaf for an instant health diagnosis.</p>
                            <Button onClick={() => setShowDiagnosisResult(true)}>
                                <span className="material-symbols-outlined">add_a_photo</span>
                                <span>Upload Photo</span>
                            </Button>
                        </div>

                         {showDiagnosisResult && (
                            <div className="mt-6">
                                <p className="text-left text-lg font-bold mb-2">Diagnosis Result</p>
                                <div className="flex flex-col md:flex-row gap-4">
                                    <img className="w-full md:w-1/3 h-auto object-cover rounded-lg" alt="A close-up of a diseased plant leaf" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDssDWo0tqQ-XDOy7Dx6N9p5UQLbtsXdzI0MIsWzznpGYhwoucb48ekmKyyO90hKJrw36s_44BYO-HT8YN1DiBSJ4ARCaf7VneQxM520FsgmmANC7SmtdnsmvLeinXITpOPtvnpmXfQZwgMKQ1LExWwyTE1AZx4FnJxDlwpNlUWhPttQRmCmwwtWMTsd7TUSLZG7yG8154Z7DwYv9V9M10Qm3pwT0sZEid6byOzjZEXTUwIRD2tCcNZY0qF72Pl9Pk19aF6Q_KSwrI"/>
                                    <div className="text-left flex-1 bg-muted p-4 rounded-lg">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <p className="text-xl font-bold text-foreground">Leaf Blight</p>
                                                <p className="text-sm text-muted-foreground">92% Confidence</p>
                                            </div>
                                            <span className="px-3 py-1 text-sm font-medium rounded-full bg-destructive/20 text-destructive-foreground">High Severity</span>
                                        </div>
                                        <p className="mt-4 font-semibold text-foreground">Recommended Actions:</p>
                                        <ul className="list-disc list-inside mt-2 text-foreground/80 space-y-1">
                                            <li>Apply a copper-based fungicide.</li>
                                            <li>Remove and destroy infected leaves.</li>
                                            <li>Improve air circulation around plants.</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
