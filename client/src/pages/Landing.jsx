import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Landing() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center relative overflow-hidden transition-colors duration-300">
      {/* Ambient background blur circles */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-400/20 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDuration: '4s' }} />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary-400/20 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDuration: '5s' }} />
      
      {/* Glassmorphism Card */}
      <div className="z-10 flex flex-col items-center justify-center p-10 glass-card rounded-3xl max-w-lg w-full mx-4 text-center transform transition-all hover:scale-[1.02] duration-500">
        
        {/* Logo Container with hover animation */}
        <div className="w-32 h-32 mb-6 rounded-2xl bg-white dark:bg-slate-800 p-2 shadow-2xl shadow-primary-500/20 overflow-hidden flex items-center justify-center hover:-translate-y-2 transition-transform duration-300">
          <img src="/logo.png" alt="TodoBuddy Logo" className="w-full h-full object-contain drop-shadow-md" />
        </div>
        
        {/* Title */}
        <h1 className="text-5xl font-extrabold tracking-tight text-slate-800 dark:text-slate-100 font-heading mb-4">
          Todo<span className="text-primary-500">Buddy</span>
        </h1>
        
        {/* Welcome Message */}
        <p className="text-xl text-slate-600 dark:text-slate-300 font-medium mb-10 leading-relaxed">
          Hi {user?.name || 'user'}, TodoBuddy welcomes u
        </p>
        
        {/* Enter Button */}
        <Link 
          to="/dashboard"
          className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-300 bg-primary-500 font-heading rounded-2xl hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-600 shadow-xl shadow-primary-500/30 overflow-hidden"
        >
          <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-white rounded-full group-hover:w-64 group-hover:h-64 opacity-10"></span>
          <span className="relative flex items-center gap-2 text-lg">
            Enter
            <svg className="w-6 h-6 transition-transform duration-300 group-hover:translate-x-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </span>
        </Link>
      </div>
    </div>
  );
}
