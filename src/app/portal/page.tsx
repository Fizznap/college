"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { Eye, EyeOff, ShieldCheck, ArrowLeft, Info } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function PortalLogin() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      institute: "",
      mobile: "",
      password: "",
      captcha: "",
      remember: false,
    }
  });

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    
    // Simulate Toast and Redirect
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
      router.push("/portal/dashboard");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-muted/30 flex flex-col items-center justify-center p-4 relative">
      {/* Custom Toast Notification */}
      {showToast && (
        <div className="absolute top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-md shadow-lg flex items-center gap-2 animate-in slide-in-from-top-2">
          <ShieldCheck className="w-5 h-5" />
          <span className="font-medium">Login successful! Redirecting...</span>
        </div>
      )}

      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Quick Guide */}
        <div className="md:col-span-4 bg-primary text-white rounded-2xl p-8 shadow-xl hidden md:flex flex-col h-full relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Image 
              src="/logo.svg" 
              alt="Background Logo" 
              width={200} 
              height={200} 
              className="w-40 h-auto object-contain grayscale invert"
            />
          </div>
          <div className="relative z-10">
            <Link href="/" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-10 transition-colors text-sm">
              <ArrowLeft className="w-4 h-4" />
              Back to Main Site
            </Link>
            
            <h2 className="text-2xl font-serif font-bold mb-8">EduPro Portal Guide</h2>
            
            <div className="space-y-6">
              {[
                "Select your Institute from the dropdown",
                "Enter your registered Mobile Number",
                "Enter your Password",
                "Enter the Captcha text shown below",
                "Click Sign In to access your dashboard"
              ].map((step, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-accent/20 text-accent flex items-center justify-center shrink-0 text-sm font-bold border border-accent/30">
                    {index + 1}
                  </div>
                  <p className="text-sm text-white/90 leading-snug pt-0.5">{step}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-12 p-4 bg-white/10 rounded-lg flex items-start gap-3">
              <Info className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <p className="text-xs text-white/80 leading-relaxed">
                If you haven't registered yet, please click on "New Registration" to create your student account.
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="md:col-span-8 bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="p-8 md:p-12">
            <div className="text-center mb-10">
              <div className="mx-auto mb-6 flex justify-center">
                <Image 
                  src="/logo.svg" 
                  alt="College Logo" 
                  width={80} 
                  height={96} 
                  className="w-auto h-20 object-contain"
                />
              </div>
              <h1 className="text-3xl font-serif font-bold text-primary mb-2">Student Login</h1>
              <p className="text-muted-foreground">Access your academic and fee details</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-md mx-auto">
              
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-foreground">Select Institute</label>
                <select 
                  className="w-full h-11 px-3 py-2 rounded-md border border-border bg-transparent focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent"
                  {...register("institute", { required: "Please select an institute" })}
                >
                  <option value="">-- Select Institute --</option>
                  <option value="sn_degree">Shankar Narayan College (Degree)</option>
                  <option value="sn_junior">Shankar Narayan Junior College</option>
                  <option value="sn_pg">Shankar Narayan PG Section</option>
                </select>
                {errors.institute && <p className="text-xs text-red-500">{errors.institute.message?.toString()}</p>}
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-foreground">Mobile Number</label>
                <input 
                  type="tel"
                  placeholder="Enter 10-digit mobile number"
                  className="w-full h-11 px-3 py-2 rounded-md border border-border bg-transparent focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent"
                  {...register("mobile", { 
                    required: "Mobile number is required",
                    pattern: { value: /^[0-9]{10}$/, message: "Enter a valid 10-digit number" }
                  })}
                />
                {errors.mobile && <p className="text-xs text-red-500">{errors.mobile.message?.toString()}</p>}
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-foreground">Password</label>
                <div className="relative">
                  <input 
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter password"
                    className="w-full h-11 pl-3 pr-10 py-2 rounded-md border border-border bg-transparent focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent"
                    {...register("password", { required: "Password is required" })}
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {errors.password && <p className="text-xs text-red-500">{errors.password.message?.toString()}</p>}
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-foreground">Captcha Verification</label>
                <div className="flex gap-4">
                  <div className="w-32 h-11 bg-muted flex items-center justify-center rounded-md border border-border font-mono font-bold tracking-widest text-lg select-none">
                    X7B9K
                  </div>
                  <input 
                    type="text"
                    placeholder="Enter text"
                    className="flex-1 h-11 px-3 py-2 rounded-md border border-border bg-transparent focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent"
                    {...register("captcha", { required: "Captcha is required" })}
                  />
                </div>
                {errors.captcha && <p className="text-xs text-red-500">{errors.captcha.message?.toString()}</p>}
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-2">
                  <input 
                    type="checkbox" 
                    id="remember" 
                    className="w-4 h-4 rounded border-border text-primary focus:ring-primary"
                    {...register("remember")}
                  />
                  <label htmlFor="remember" className="text-sm text-foreground cursor-pointer">Remember Me</label>
                </div>
                <Link href="#" className="text-sm font-semibold text-primary hover:text-accent">
                  Forgot Password?
                </Link>
              </div>

              <Button 
                type="submit" 
                className="w-full h-11 text-base mt-4" 
                disabled={isSubmitting}
              >
                {isSubmitting ? "Signing in..." : "Sign In"}
              </Button>

              <div className="text-center pt-4 border-t border-border mt-8">
                <p className="text-sm text-muted-foreground">
                  Don't have an account?{" "}
                  <Link href="#" className="font-semibold text-primary hover:text-accent">
                    New Registration
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}
