'use server';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function registerUser(formData) {
  const name = formData.get('name');
  const email = formData.get('email');
  const password = formData.get('password');

  // 1. Validation (Server Side)
  if (!name || !email || password.length < 6) {
    return { error: "Invalid data. Password must be 6+ characters." };
  }

  // 2. Mock Registration
  const newUser = { name, email, role: 'student' };

  // 3. Set a Cookie to persist the session (Modern standard)
  const cookieStore = await cookies();
  cookieStore.set('user_session', JSON.stringify(newUser), {
    httpOnly: true,
    secure: process.env.NODE_SET !== 'development',
    maxAge: 60 * 60 * 24 * 7, // 1 week
    path: '/',
  });

  // 4. Redirect to home
  redirect('/');
}