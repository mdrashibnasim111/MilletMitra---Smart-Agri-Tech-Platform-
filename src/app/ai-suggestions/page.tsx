
'use client';

import { useState, useRef, ChangeEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { RecommendationCarousel } from '@/components/ai/recommendation-carousel';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { diagnoseCrop, type DiagnoseCropOutput } from '@/ai/flows/diagnose-crop-flow';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';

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
    const [diagnosisResult, setDiagnosisResult] = useState<DiagnoseCropOutput | null>(null);
    const [uploadedImage, setUploadedImage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { toast } = useToast();

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const dataUri = e.target?.result as string;
                setUploadedImage(dataUri);
                handleDiagnose(dataUri);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleDiagnose = async (photoDataUri: string) => {
        setIsLoading(true);
        setDiagnosisResult(null);

        try {
            const result = await diagnoseCrop({ photoDataUri });
            setDiagnosisResult(result);
        } catch (error) {
            console.error("Diagnosis failed:", error);
            toast({
                variant: "destructive",
                title: "Diagnosis Failed",
                description: "Could not get a diagnosis. Please try again.",
            });
        } finally {
            setIsLoading(false);
        }
    };

    const getSeverityBadgeClass = (severity: string) => {
        switch (severity?.toLowerCase()) {
            case 'high':
                return 'bg-destructive/20 text-destructive-foreground';
            case 'medium':
                return 'bg-yellow-500/20 text-yellow-600';
            case 'low':
                return 'bg-green-500/20 text-green-600';
            default:
                return 'bg-muted text-muted-foreground';
        }
    };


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
                             <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleFileChange}
                                className="hidden"
                                accept="image/*"
                            />
                            <Button onClick={handleUploadClick}>
                                <span className="material-symbols-outlined">add_a_photo</span>
                                <span>Upload Photo</span>
                            </Button>
                        </div>

                         {(isLoading || diagnosisResult) && (
                            <div className="mt-6">
                                <p className="text-left text-lg font-bold mb-2">Diagnosis Result</p>
                                {isLoading ? (
                                    <div className="flex flex-col md:flex-row gap-4">
                                        <Skeleton className="w-full md:w-1/3 aspect-square rounded-lg" />
                                        <div className="text-left flex-1 bg-muted p-4 rounded-lg space-y-3">
                                            <Skeleton className="h-6 w-1/2" />
                                            <Skeleton className="h-4 w-1/4" />
                                            <div className="pt-4 space-y-2">
                                                <Skeleton className="h-5 w-3/4" />
                                                <Skeleton className="h-4 w-full" />
                                                <Skeleton className="h-4 w-full" />
                                            </div>
                                        </div>
                                    </div>
                                ) : diagnosisResult && uploadedImage && (
                                     <div className="flex flex-col md:flex-row gap-4">
                                        <img className="w-full md:w-1/3 h-auto object-cover rounded-lg" alt="Uploaded plant leaf" src={uploadedImage}/>
                                        <div className="text-left flex-1 bg-muted p-4 rounded-lg">
                                            {!diagnosisResult.isPlant ? (
                                                 <Alert variant="destructive">
                                                    <AlertTitle>Not a Plant</AlertTitle>
                                                    <AlertDescription>
                                                        The uploaded image does not appear to be a plant. Please upload a clear photo of a plant leaf.
                                                    </AlertDescription>
                                                </Alert>
                                            ) : (
                                                <>
                                                    <div className="flex justify-between items-start">
                                                        <div>
                                                            <p className="text-xl font-bold text-foreground">{diagnosisResult.diagnosis.problem}</p>
                                                            <p className="text-sm text-muted-foreground">{diagnosisResult.identification.commonName} ({diagnosisResult.identification.latinName})</p>
                                                        </div>
                                                        <span className={`px-3 py-1 text-sm font-medium rounded-full ${getSeverityBadgeClass(diagnosisResult.diagnosis.severity)}`}>
                                                            {diagnosisResult.diagnosis.severity} Severity
                                                        </span>
                                                    </div>
                                                     <p className="mt-4 text-sm text-muted-foreground">{diagnosisResult.diagnosis.description}</p>
                                                    <p className="mt-4 font-semibold text-foreground">Recommended Actions:</p>
                                                    <ul className="list-disc list-inside mt-2 text-foreground/80 space-y-1">
                                                        {diagnosisResult.remedy.actions.map((action, index) => (
                                                            <li key={index}>{action}</li>
                                                        ))}
                                                    </ul>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                )}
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
