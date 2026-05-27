"use client";

import { useForm } from "react-hook-form";
import { MapPin, Phone, Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data: any) => {
    alert("Thank you! Your message has been sent successfully.");
    reset();
  };

  return (
    <div className="bg-white pb-20">
      <div className="bg-primary text-white py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Contact Us</h1>
        <p className="text-lg text-white/80 max-w-2xl mx-auto">
          We are here to help and answer any questions you might have.
        </p>
      </div>

      <div className="container mx-auto px-4 py-16 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Contact Information & Map */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-serif font-bold text-primary mb-6">Get in Touch</h2>
              <div className="w-16 h-1 bg-accent mb-8 rounded-full"></div>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/5 text-primary rounded-xl flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-foreground mb-1">Our Location</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Mahavydyalaya Marg, Navghar Gaon,<br />
                      Bhayandar (East), Thane - 401105,<br />
                      Maharashtra, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/5 text-primary rounded-xl flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-foreground mb-1">Phone Number</h3>
                    <p className="text-muted-foreground">+91 (22) 1234 5678</p>
                    <p className="text-muted-foreground">+91 (22) 8765 4321</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/5 text-primary rounded-xl flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-foreground mb-1">Email Address</h3>
                    <p className="text-muted-foreground">info@sncollege.edu.in</p>
                    <p className="text-muted-foreground">admissions@sncollege.edu.in</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Embed */}
            <div className="h-64 rounded-2xl overflow-hidden border border-border shadow-sm">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15065.74872957904!2d72.8488094!3d19.2982846!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b04e6c1e1451%3A0x6b4f62fa0d1a4bb7!2sShankar%20Narayan%20College!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-muted/30 p-8 md:p-10 rounded-3xl border border-border">
            <h3 className="text-2xl font-serif font-bold text-primary mb-2">Send us a Message</h3>
            <p className="text-muted-foreground mb-8">Fill out the form below and we will get back to you shortly.</p>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-foreground">Full Name</label>
                <input 
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full h-11 px-4 py-2 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-shadow"
                  {...register("name", { required: "Name is required" })}
                />
                {errors.name && <p className="text-xs text-red-500">{errors.name.message?.toString()}</p>}
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-foreground">Mobile Number</label>
                <input 
                  type="tel"
                  placeholder="Enter your 10-digit mobile number"
                  className="w-full h-11 px-4 py-2 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-shadow"
                  {...register("mobile", { 
                    required: "Mobile number is required",
                    pattern: { value: /^[0-9]{10}$/, message: "Enter a valid 10-digit number" }
                  })}
                />
                {errors.mobile && <p className="text-xs text-red-500">{errors.mobile.message?.toString()}</p>}
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-foreground">Email Address</label>
                <input 
                  type="email"
                  placeholder="Enter your email address"
                  className="w-full h-11 px-4 py-2 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-shadow"
                  {...register("email", { 
                    required: "Email is required",
                    pattern: { value: /^\S+@\S+$/i, message: "Enter a valid email address" }
                  })}
                />
                {errors.email && <p className="text-xs text-red-500">{errors.email.message?.toString()}</p>}
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-foreground">Your Query</label>
                <textarea 
                  placeholder="How can we help you?"
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-shadow resize-none"
                  {...register("query", { required: "Please enter your query" })}
                ></textarea>
                {errors.query && <p className="text-xs text-red-500">{errors.query.message?.toString()}</p>}
              </div>

              <Button type="submit" size="lg" className="w-full bg-primary text-white hover:bg-primary-light font-bold mt-2">
                <Send className="w-4 h-4 mr-2" />
                Send Message
              </Button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
