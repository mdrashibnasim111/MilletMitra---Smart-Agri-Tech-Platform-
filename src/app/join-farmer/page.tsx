
'use client';

import React, { useState, useRef, ChangeEvent, KeyboardEvent } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function JoinFarmerPage() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState(new Array(6).fill(''));
  const otpInputs = useRef<(HTMLInputElement | null)[]>([]);

  const handleOtpChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
    const { value } = e.target;
    if (/[^0-9]/.test(value)) return; // Only allow numbers

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Move to next input
    if (value && index < 5) {
      otpInputs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpInputs.current[index - 1]?.focus();
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col justify-between overflow-x-hidden">
      <div className="flex flex-col">
        <header className="flex items-center p-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/home">
              <ArrowLeft />
              <span className="sr-only">Back</span>
            </Link>
          </Button>
          <h1 className="flex-1 text-center text-xl font-bold pr-8">
            Join as Farmer
          </h1>
        </header>
        <main className="flex flex-col gap-6 p-4">
          <div className="flex flex-col gap-2">
            <Label
              className="text-base font-medium"
              htmlFor="phone-number"
            >
              Phone Number
            </Label>
            <div className="relative">
              <Input
                id="phone-number"
                placeholder="Enter your phone number"
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="h-auto p-4 text-base"
              />
              <Button
                variant="link"
                className="absolute inset-y-0 right-0 flex items-center pr-4 text-sm font-semibold"
              >
                Send OTP
              </Button>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Label className="text-base font-medium">Enter OTP</Label>
            <div className="flex gap-2">
              {otp.map((digit, index) => (
                <Input
                  key={index}
                  ref={(el) => (otpInputs.current[index] = el)}
                  value={digit}
                  onChange={(e) => handleOtpChange(e, index)}
                  onKeyDown={(e) => handleOtpKeyDown(e, index)}
                  maxLength={1}
                  className="h-auto flex-1 p-4 text-center text-base"
                />
              ))}
            </div>
            <div className="mt-2 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Didn&apos;t receive OTP?
              </p>
              <Button variant="link" className="p-0 text-sm font-semibold">
                Resend OTP
              </Button>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Label
              className="text-base font-medium"
              htmlFor="farm-size"
            >
              Farm Size (in acres)
            </Label>
            <Input
              id="farm-size"
              placeholder="Enter farm size"
              type="number"
              className="h-auto p-4 text-base"
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label
              className="text-base font-medium"
              htmlFor="crops-grown"
            >
              Crops Grown
            </Label>
            <Input
              id="crops-grown"
              placeholder="e.g., Millets, Corn, Wheat"
              type="text"
              className="h-auto p-4 text-base"
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label
              className="text-base font-medium"
              htmlFor="location"
            >
              Location
            </Label>
            <Input
              id="location"
              placeholder="Enter your farm's location"
              type="text"
              className="h-auto p-4 text-base"
            />
          </div>
        </main>
      </div>
      <div className="p-4 pb-8">
        <Button className="w-full rounded-full py-6 text-center text-base font-bold">
          Complete Registration
        </Button>
      </div>
    </div>
  );
}
