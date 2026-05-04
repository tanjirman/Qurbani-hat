'use client';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import React from 'react';
import { useAnimalDetails } from '@/lib/hooks/useAnimalDetails';
import { formatPrice } from '@/lib/animalUtils';

const AnimalDetailsPage = () => {
    const { id } = useParams();
  const { animal, user, loading, handleBookingSubmit } = useAnimalDetails(id);

  if (loading || !animal) {
    return <div className="min-h-screen flex items-center justify-center font-bold">Loading...</div>;
  }
    return (
        <div className="min-h-screen bg-slate-50 py-12 lg:py-20">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Visual Side */}
          <div className="lg:col-span-7">
            <div className="relative h-[500px] w-full rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white">
              <Image src={animal.image} alt={animal.name} fill className="object-cover" />
            </div>
          </div>

          {/* Logic/Form Side */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100">
              <h1 className="text-4xl font-black text-slate-900">{animal.name}</h1>
              <p className="text-green-600 font-bold mb-4">{animal.breed}</p>
              <p className="text-slate-500 mb-6">{animal.description}</p>
              <p className="text-3xl font-black text-slate-900">{formatPrice(animal.price)}</p>
            </div>

            <div className="bg-slate-900 text-white p-10 rounded-[2.5rem]">
              <h2 className="text-2xl font-bold mb-6">Booking Details</h2>
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Your Full Name" 
                  required 
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 outline-none"
                />
                <input 
                  type="email" 
                  value={user?.email || ""} 
                  readOnly 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-slate-400"
                />
                <button type="submit" className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-4 rounded-xl transition-all active:scale-95">
                  Confirm Booking
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
    );
};

export default AnimalDetailsPage;