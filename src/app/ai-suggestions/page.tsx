
'use client';

import { useState, useRef, ChangeEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { diagnoseCrop, type DiagnoseCropOutput } from '@/ai/flows/diagnose-crop-flow';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent } from '@/components/ui/card';


export default function AiSuggestionsPage() {
    const [diagnosisResult, setDiagnosisResult] = useState<DiagnoseCropOutput | null>(null);
    const [uploadedImage, setUploadedImage] = useState<string | null>(null);
    const [isDiagnosing, setIsDiagnosing] = useState(false);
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
        setIsDiagnosing(true);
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
            setIsDiagnosing(false);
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
        <div className="flex-grow space-y-4 p-4">
            <div className="flex flex-col gap-2">
                 <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary-foreground">camera_alt</span>
                    <h2 className="text-foreground text-[22px] font-bold leading-tight tracking-[-0.015em]">Diagnose Your Crop</h2>
                </div>
                 <Card>
                    <CardContent className="p-4 text-center">
                        <div className="flex flex-col items-center justify-center border-2 border-dashed border-border rounded-xl p-8 space-y-4">
                            <span className="material-symbols-outlined text-5xl text-muted-foreground">upload_file</span>
                            <p className="text-muted-foreground">Upload a photo of your millet plant for an instant health diagnosis.</p>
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

                        {(isDiagnosing || diagnosisResult) && (
                            <div className="mt-6">
                                <p className="text-left text-lg font-bold mb-2">Diagnosis Result</p>
                                {isDiagnosing ? (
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
                                        <img className="w-full md:w-1/3 h-auto object-cover rounded-lg" alt="Uploaded plant" src={uploadedImage}/>
                                        <div className="text-left flex-1 bg-muted p-4 rounded-lg">
                                            {!diagnosisResult.isPlant ? (
                                                <Alert variant="destructive">
                                                    <AlertTitle>Not a Plant</AlertTitle>
                                                    <AlertDescription>
                                                        The uploaded image does not appear to be a plant. Please upload a clear photo of a millet plant.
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
                    </CardContent>
                 </Card>
            </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
