import { useEffect, useContext, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { AuthContext } from '@/context/AuthContext';
import { toast } from 'react-hot-toast';
import animals from "../../../public/data/animal.json"; 
import { findAnimalById } from '../animalUtils';

export const useAnimalDetails = (id) => {



    






  const { user, loading } = useContext(AuthContext);
  const router = useRouter();

  // 1. Calculate the animal immediately during render
  const animal = useMemo(() => {
    if (!id) return null;
    // Changed animalsData to animals to match your import
    return findAnimalById(animals, id); 
  }, [id]);

  // 2. Keep useEffect ONLY for side effects (Redirects & Toasts)
  useEffect(() => {
    // We only redirect if loading is finished and no user is found
    if (!loading && !user) {
      toast.error("Please login to see details");
      router.push('/login');
    }
  }, [user, loading, router]);

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    
    // Safety check to ensure animal data exists before toasting
    if (!animal) {
      toast.error("Animal data not found.");
      return;
    }

    toast.success(`Booking request for ${animal.name} sent!`);
    e.target.reset();


if (!user) {
    toast.error("Please login to book this animal");
    return;
  }

  // 2. Create a "Loading" promise toast for a premium feel
  const bookingPromise = new Promise((resolve) => setTimeout(resolve, 1500));

  toast.promise(bookingPromise, {
    loading: 'Processing your request...',
    success: <b>Booking request for ${animal?.name} sent!</b>,
    error: <b>Could not send request.</b>,
  }, {
    style: {
      borderRadius: '15px',
      background: '#1e293b', // Dark Slate
      color: '#fff',
    },
    success: {
      duration: 5000,
      icon: '🐄', // Custom livestock icon
    },
  });

  // 3. Reset the form after success
  e.target.reset();




  };

  return { animal, user, loading, handleBookingSubmit };
};