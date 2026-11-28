import { useEffect, useRef, useState, useContext } from "react";
import { AuthContext } from '../contexts/AuthContext'
import {Link} from 'react-router-dom'

export default function Login() {
   const [shown, setShown] = useState(false);
   const [status, setStatus] = useState("idle");
   const [formData, setFormData] = useState({username: '', email: '', password: ''})
   const passwordRef = useRef(null);
   const timer = useRef(null);
   useEffect(() => () => clearTimeout(timer.current), []);


   const { registerUser } = useContext(AuthContext)

   const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value })
   }

   const signIn = async (event) => {
      event.preventDefault();
      setStatus("busy");
      try {
        await registerUser({username:formData.username, email:formData.email, hash_password:formData.password})
      } catch (error) {
        console.error("Error while register user:", error);
        setStatus("error");
      }
   };
   const busy = status === "busy";
   const failed = status === "error";

   return (
      <section aria-labelledby="login-card-title" className="flex min-h-screen flex-col items-center justify-center bg-neutral-100 px-4 py-16 dark:bg-neutral-950">
         <div className="w-full max-w-sm">
            <div className="rounded-2xl bg-white p-6 shadow-xs ring-1 ring-neutral-950/10 sm:p-8 dark:bg-neutral-900 dark:ring-neutral-800">
               <span className="flex size-10 items-center justify-center rounded-xl bg-neutral-950 text-white dark:bg-neutral-50 dark:text-neutral-950">
                  <svg className="size-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 7h.01" /><path d="M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20" /><path d="m20 7 2 .5-2 .5" /><path d="M10 18v3" /><path d="M14 17.75V21" /><path d="M7 18a6 6 0 0 0 3.84-10.61" /></svg>
               </span>
               <h1 id="login-card-title" className="mt-6 text-2xl font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">Create your Kestrel account</h1>
               <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">Free for three projects. No card needed.</p>

               <form id="login-card-form" onSubmit={signIn} className="my-3 space-y-4">
                  <div id="login-card-error" role="alert" hidden={!failed} className="flex gap-2.5 rounded-lg bg-red-50 p-3 text-[13px] text-red-700 ring-1 ring-red-600/20 ring-inset dark:bg-red-500/10 dark:text-red-400 dark:ring-red-500/20">
                     <svg className="mt-0.5 size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><line x1="12" x2="12" y1="8" y2="12" /><line x1="12" x2="12.01" y1="16" y2="16" /></svg>
                     <p>That email or username may already exist. please try different email or username</p>
                  </div>
                  <div>
                     <label htmlFor="login-card-username" className="mb-1.5 block text-sm font-medium text-neutral-950 dark:text-neutral-50">Username</label>
                     <input onChange={handleChange} id="login-card-username" value={formData.username} name="username" type="text" required aria-invalid={failed ? "true" : undefined} aria-describedby={failed ? "login-card-error" : undefined} placeholder="maya783" className="block h-10 w-full rounded-lg bg-neutral-100 px-3 text-sm text-neutral-950 outline-1 -outline-offset-1 outline-neutral-200 placeholder:text-neutral-600 hover:outline-neutral-300 focus:outline-2 focus:-outline-offset-2 focus:outline-zinc-950 dark:bg-neutral-900 dark:text-neutral-50 dark:outline-neutral-700 dark:placeholder:text-neutral-400 dark:hover:outline-neutral-600 dark:focus:outline-zinc-50 aria-invalid:outline-red-600 dark:aria-invalid:outline-red-500" />
                  </div>
                  <div>
                     <label htmlFor="login-card-email" className="mb-1.5 block text-sm font-medium text-neutral-950 dark:text-neutral-50">Email</label>
                     <input onChange={handleChange} id="login-card-email" value={formData.email} name="email" type="email" autoComplete="email" required aria-invalid={failed ? "true" : undefined} aria-describedby={failed ? "login-card-error" : undefined} placeholder="maya@example.com" className="block h-10 w-full rounded-lg bg-neutral-100 px-3 text-sm text-neutral-950 outline-1 -outline-offset-1 outline-neutral-200 placeholder:text-neutral-600 hover:outline-neutral-300 focus:outline-2 focus:-outline-offset-2 focus:outline-zinc-950 dark:bg-neutral-900 dark:text-neutral-50 dark:outline-neutral-700 dark:placeholder:text-neutral-400 dark:hover:outline-neutral-600 dark:focus:outline-zinc-50 aria-invalid:outline-red-600 dark:aria-invalid:outline-red-500" />
                  </div>
                  <div>
                     <div className="mb-1.5 flex items-center justify-between gap-4">
                        <label htmlFor="login-card-password" className="text-sm font-medium text-neutral-950 dark:text-neutral-50">Password</label>
                     </div>
                     <div className="relative">
                        <input onChange={handleChange} ref={passwordRef} id="login-card-password" value={formData.password} name="password" type={shown ? "text" : "password"} autoComplete="current-password" required className="block h-10 w-full rounded-lg bg-neutral-100 pr-11 pl-3 text-sm text-neutral-950 outline-1 -outline-offset-1 outline-neutral-200 hover:outline-neutral-300 focus:outline-2 focus:-outline-offset-2 focus:outline-zinc-950 aria-invalid:outline-red-600 dark:bg-neutral-900 dark:text-neutral-50 dark:outline-neutral-700 dark:hover:outline-neutral-600 dark:focus:outline-zinc-50" />
                        <button type="button" id="login-card-toggle" onClick={() => setShown(!shown)} aria-label={shown ? "Hide password" : "Show password"} aria-pressed={shown ? "true" : "false"} aria-controls="login-card-password" className="group absolute inset-y-0 right-0 flex w-10 cursor-pointer items-center justify-center rounded-r-lg text-neutral-600 transition-colors duration-150 hover:text-neutral-950 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-zinc-950 dark:text-neutral-400 dark:hover:text-neutral-50 dark:focus-visible:outline-zinc-50">
                           <svg className="size-4 group-aria-pressed:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /><circle cx="12" cy="12" r="3" /></svg>
                           <svg className="hidden size-4 group-aria-pressed:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" /><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" /><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" /><path d="m2 2 20 20" /></svg>
                        </button>
                     </div>
                  </div>
                  <button type="submit" id="login-card-submit" disabled={busy} aria-busy={busy ? "true" : undefined} className="group mt-2 inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-zinc-950 px-4 text-sm font-medium text-white shadow-xs transition-colors duration-150 hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:outline-zinc-50">
                     <svg className="hidden size-4 animate-spin group-aria-busy:block motion-reduce:animate-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-6.219-8.56" /></svg>
                     <span id="login-card-submit-label">{busy ? "Try to Create account" : "Create account"}</span>
                  </button>
               </form>
            </div>
            <p className="mt-6 text-center text-sm text-neutral-600 dark:text-neutral-400">Already have an account? <Link to="/login" className="rounded-sm font-medium text-zinc-950 underline decoration-zinc-950/30 underline-offset-4 transition-colors duration-150 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:text-zinc-50 dark:decoration-zinc-50/30 dark:focus-visible:outline-zinc-50">Sign in</Link></p>
         </div>
      </section>
   );
}