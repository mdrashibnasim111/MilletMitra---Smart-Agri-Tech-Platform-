
'use client';

import { useRouter } from 'next/navigation';
import { Plus, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { usePayment } from '@/context/payment-context';

function UpiIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="48"
            height="18"
            viewBox="0 0 48 18"
            fill="none"
            {...props}
        >
            <path
                d="M3.504 11.232v-4.5h2.208v4.5h-2.208ZM0 17.688V.191h5.712v2.232H2.208V7.2h2.88v2.256h-2.88v6.024H5.76v2.208H0Z"
                fill="#545454"
            />
            <path
                d="M14.93 17.688v-2.208l-2.616-2.688 2.616-2.76v-2.76L10.298 12v5.688h4.632Zm-4.632-7.92v-5.64h4.632v2.208l2.616 2.688-2.616 2.76v.684H7.682v-.024h2.616Z"
                fill="url(#a)"
            />
            <path
                d="M21.05 17.688V.191h5.688v15.288h2.208v2.208h-7.896Z"
                fill="#545454"
            />
            <path
                d="M48 .191H30.434v17.52h2.208V2.423H48V.191Z"
                fill="#545454"
            />
            <defs>
                <linearGradient
                    id="a"
                    x1="12.602"
                    x2="12.602"
                    y1="4.127"
                    y2="15.023"
                    gradientUnits="userSpaceOnUse"
                >
                    <stop stopColor="#F5A623" />
                    <stop offset=".51" stopColor="#F7931E" />
                    <stop offset="1" stopColor="#FF7742" />
                </linearGradient>
            </defs>
        </svg>
    )
}

function MastercardIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg width="40" height="25" viewBox="0 0 40 25" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <rect width="40" height="25" rx="4" fill="#fff" />
            <circle cx="12" cy="12.5" r="7" fill="#EB001B" />
            <circle cx="28" cy="12.5" r="7" fill="#F79E1B" />
            <path d="M20 12.5C20 16.366 16.866 19.5 13 19.5C9.13401 19.5 6 16.366 6 12.5C6 8.63401 9.13401 5.5 13 5.5C16.866 5.5 20 8.63401 20 12.5Z" fill="#FF5F00" />
        </svg>
    )
}


export default function PaymentMethodPage() {
    const router = useRouter();
    const { paymentMethod, setPaymentMethod } = usePayment();

    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1 container mx-auto py-8 md:py-12">
                 <div className="max-w-2xl mx-auto">
                    <div className="flex items-center mb-6">
                        <Button variant="ghost" size="icon" onClick={() => router.back()}>
                            <span className="material-symbols-outlined">arrow_back</span>
                        </Button>
                        <h1 className="text-xl font-bold text-center flex-1 pr-10">Change Payment Method</h1>
                    </div>
                    
                    <div className="space-y-3">
                         <h3 className="text-base font-bold">Select a Payment Method</h3>
                         <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                            <Label htmlFor="cod" className="flex items-center gap-4 rounded-lg border p-4 cursor-pointer bg-card has-[:checked]:border-primary">
                                <div className="flex items-center gap-4 grow">
                                    <div className="flex items-center justify-center size-8 bg-primary/10 rounded-full text-primary">
                                        <span className="material-symbols-outlined">payments</span>
                                    </div>
                                    <p className="font-medium">Cash on Delivery (COD)</p>
                                </div>
                                <RadioGroupItem value="cod" id="cod" />
                            </Label>

                             <Label htmlFor="upi" className="flex items-center gap-4 rounded-lg border p-4 cursor-pointer bg-card has-[:checked]:border-primary">
                                <div className="flex items-center gap-4 grow">
                                    <div className="flex items-center justify-center size-8 bg-primary/10 rounded-full text-primary">
                                        <UpiIcon className="h-auto w-auto" />
                                    </div>
                                    <p className="font-medium">UPI</p>
                                </div>
                                <RadioGroupItem value="upi" id="upi" />
                            </Label>

                            <div>
                                <Label htmlFor="card" className="flex items-center gap-4 rounded-lg border p-4 cursor-pointer bg-card has-[:checked]:border-primary">
                                    <div className="flex items-center gap-4 grow">
                                        <div className="flex items-center justify-center size-8 bg-primary/10 rounded-full text-primary">
                                            <span className="material-symbols-outlined">credit_card</span>
                                        </div>
                                        <p className="font-medium">Credit/Debit Card</p>
                                    </div>
                                    <RadioGroupItem value="card" id="card" />
                                </Label>
                                {paymentMethod === 'card' && (
                                    <div className="ml-12 pl-1 mt-3">
                                        <div className="flex items-center gap-4 bg-muted/50 p-3 rounded-lg">
                                            <MastercardIcon />
                                            <div>
                                                <p className="text-sm font-medium">Visa **** 1234</p>
                                                <p className="text-xs text-muted-foreground">Expires 12/25</p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                             <Label htmlFor="wallet" className="flex items-center gap-4 rounded-lg border p-4 cursor-pointer bg-card has-[:checked]:border-primary">
                                <div className="flex items-center gap-4 grow">
                                    <div className="flex items-center justify-center size-8 bg-primary/10 rounded-full text-primary">
                                        <span className="material-symbols-outlined">account_balance_wallet</span>
                                    </div>
                                    <p className="font-medium">Digital Wallets</p>
                                </div>
                                <RadioGroupItem value="wallet" id="wallet" />
                            </Label>
                         </RadioGroup>

                        <button className="w-full flex items-center gap-4 bg-card p-4 rounded-lg border border-dashed hover:border-primary">
                            <div className="text-primary flex items-center justify-center rounded-lg bg-primary/10 shrink-0 size-10">
                                <Plus />
                            </div>
                            <p className="font-medium flex-1 text-left">Add New Payment Method</p>
                             <ChevronRight className="h-5 w-5 text-muted-foreground" />
                        </button>
                    </div>


                    <div className="sticky bottom-0 bg-background/80 dark:bg-background/80 backdrop-blur-sm py-4 mt-6">
                        <Button className="w-full h-14 text-base" onClick={() => router.push('/checkout')}>
                            Update Payment Method
                        </Button>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}

    