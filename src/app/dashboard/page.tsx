import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';
import { redirect } from 'next/navigation';

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get('auth-token')?.value;

  if (!token) {
    redirect('/login');
  }

  let user: jwt.JwtPayload | null = null;
  try {
    user = jwt.verify(token, process.env.JWT_SECRET || 'secret-key') as jwt.JwtPayload;
  } catch (error) {
    redirect('/login');
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col items-center justify-center">
      <div className="bg-white dark:bg-slate-800 p-10 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 w-full max-w-lg text-center">
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
          Dashboard
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mb-8 text-lg">
          Selamat datang, <span className="font-semibold text-blue-600 dark:text-blue-400">{user?.email || 'User'}</span>!
        </p>

        <form action="/api/auth/logout" method="POST">
          <button
            type="submit"
            className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors"
          >
            Logout
          </button>
        </form>
      </div>
    </div>
  );
}
