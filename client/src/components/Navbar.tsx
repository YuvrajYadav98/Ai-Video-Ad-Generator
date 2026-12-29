// import { DollarSignIcon, FolderEditIcon, GalleryHorizontalEnd, MenuIcon, SparkleIcon, XIcon } from 'lucide-react';
// import { GhostButton, PrimaryButton } from './Buttons';
// import { useEffect, useState } from 'react';
// import { motion } from 'framer-motion';
// import { Link, useLocation, useNavigate } from 'react-router-dom';
// import { assets } from "../assets/assets";
// import { useClerk, useUser, UserButton, useAuth } from '@clerk/react';
// import api from '../configs/axios';
// import toast from 'react-hot-toast';


// export default function Navbar() {

//     const navigate = useNavigate()
//     const {user} = useUser()
//     const { openSignIn, openSignUp } = useClerk()

//     const [isOpen, setIsOpen] = useState(false);

//     const [credits, setCredits] = useState(0);
//     const { pathname } = useLocation()
//     const { getToken } = useAuth()

//     const navLinks = [
//         { name: 'Home', href: '/#' },
//         { name: 'create', href: '/generate' },
//         { name: 'Community', href: '/community' },
//         { name: 'Plans', href: '/plans' },
//     ];

//     const getUserCredits = async () => {
//         try {
//             const token = await getToken()
//             const {data} = await api.get('/api/user/credits', { headers: { Authorization: `Bearer ${token}` } })
//             setCredits(data.credits)
//         } catch (error: any) {
//             toast.error(error?.response?.data?.message || error.message)
//             console.log(error);

//         }
//     }

//     useEffect(() => {
//         if (user) {
//             (async ()=> await getUserCredits())();
//         }
//     }, [user, pathname])

//     return (
//         <motion.nav className='fixed top-5 left-0 right-0 z-50 px-4'
//             initial={{ y: -100, opacity: 0 }}
//             animate={{ y: 0, opacity: 1 }}
//             viewport={{ once: true }}
//             transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1 }}
//         >
//             <div className='max-w-6xl mx-auto flex items-center justify-between bg-black/50 backdrop-blur-md border border-white/4 rounded-2xl p-3'>
//                 <Link to='/' onClick={() => scrollTo(0, 0)}>
//                     <img src={assets.logo} alt="logo" className="h-8" />
//                 </Link>

//                 <div className='hidden md:flex items-center gap-8 text-sm font-medium text-gray-300'>
//                     {navLinks.map((link) => (
//                         <Link onClick={() => scrollTo(0, 0)} to={link.href} key={link.name} className="hover:text-white transition">
//                             {link.name}
//                         </Link>
//                     ))}
//                 </div>

//                 {!user ? (
//                     <div className='hidden md:flex items-center gap-3'>
//                         <button onClick={() => openSignIn()} className='text-sm font-medium text-gray-300 hover:text-white transition max-sm:hidden'>
//                             Sign in
//                         </button>
//                         <PrimaryButton onClick={() => openSignUp()} className='max-sm:text-xs hidden sm:inline-block'>Get Started</PrimaryButton>
//                     </div>
//                 ) : (
//                     <div className='flex gap-2'>
//                         <GhostButton onClick={() => navigate('/plans')} className='border-none text-gray-300 sm:py-1.5'>Credits: {credits}</GhostButton>
//                         <UserButton>
//                             <UserButton.MenuItems>

//                                 <UserButton.Action label='Generate' labelIcon={<SparkleIcon size={14} />} onClick={() => navigate('/generate')} />

//                                 <UserButton.Action label='My Generations' labelIcon={<FolderEditIcon size={14} />} onClick={() => navigate('/my-generations')} />

//                                 <UserButton.Action label='Community' labelIcon={<GalleryHorizontalEnd size={14} />} onClick={() => navigate('/community')} />

//                                 <UserButton.Action label='Plans' labelIcon={<DollarSignIcon size={14} />} onClick={() => navigate('/plans')} />

//                                 <UserButton.Action label='guide to used this app' labelIcon={<DollarSignIcon size={14} />} onClick={() => navigate('/plans')} />


//                             </UserButton.MenuItems>
//                         </UserButton>
//                     </div>
//                 )}

//                 {!user && <button onClick={() => setIsOpen(!isOpen)} className='md:hidden'>
//                     <MenuIcon className='size-6' />
//                 </button>}


//             </div>
//             <div className={`flex flex-col items-center justify-center gap-6 text-lg font-medium fixed inset-0 bg-black/40 backdrop-blur-md z-50 transition-all duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
//                 {navLinks.map((link) => (
//                     <a key={link.name} href={link.href} onClick={() => setIsOpen(false)}>
//                         {link.name}
//                     </a>
//                 ))}

//                 <button onClick={() => { openSignIn(); setIsOpen(false); }} className='font-medium text-gray-300 hover:text-white transition'>
//                     Sign in
//                 </button>
//                 <PrimaryButton onClick={() => { openSignUp(); setIsOpen(false); }}>Get Started</PrimaryButton>

//                 <button
//                     onClick={() => setIsOpen(false)}
//                     className="rounded-md bg-white p-2 text-gray-800 ring-white active:ring-2"
//                 >
//                     <XIcon />
//                 </button>
//             </div>
//         </motion.nav>
//     );
// };
















import {
  DollarSignIcon,
  FolderEditIcon,
  GalleryHorizontalEnd,
  MenuIcon,
  SparkleIcon,
  XIcon
} from 'lucide-react';

import { GhostButton, PrimaryButton } from './Buttons';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { assets } from "../assets/assets";
import {
  useClerk,
  useUser,
  UserButton,
  useAuth
} from '@clerk/react';

import api from '../configs/axios';

export default function Navbar() {

  const navigate = useNavigate();

  const { user } = useUser();
  const { openSignIn, openSignUp } = useClerk();
  const { getToken } = useAuth();

  const [isOpen, setIsOpen] = useState(false);

  // null = loading state
  const [credits, setCredits] = useState<number | null>(null);

  const { pathname } = useLocation();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Create', href: '/generate' },
    { name: 'Community', href: '/community' },
    { name: 'Plans', href: '/plans' },
  ];

  // =========================
  // GET USER CREDITS
  // =========================
  const getUserCredits = async () => {
    try {

      const token = await getToken();

      if (!token) return;

      const { data } = await api.get(
        '/api/user/credits',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setCredits(data?.credits ?? 0);

    } catch (error) {
      console.log("Credits fetch error:", error);
    }
  };

  // =========================
  // FETCH ONLY WHEN USER LOGIN
  // =========================
  useEffect(() => {

    if (user) {
      getUserCredits();
    } else {
      setCredits(null);
    }

  }, [user]);

  return (
    <motion.nav
      className='fixed top-5 left-0 right-0 z-50 px-4'
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{
        type: "spring",
        stiffness: 250,
        damping: 70,
        mass: 1
      }}
    >

      <div className='max-w-6xl mx-auto flex items-center justify-between bg-black/50 backdrop-blur-md border border-white/10 rounded-2xl p-3'>

        {/* LOGO */}
        <Link to='/' onClick={() => scrollTo(0, 0)}>
          <img
            src={assets.logo}
            alt="logo"
            className="h-8"
          />
        </Link>

        {/* DESKTOP NAV */}
        <div className='hidden md:flex items-center gap-8 text-sm font-medium text-gray-300'>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              onClick={() => scrollTo(0, 0)}
              className='hover:text-white transition'
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* AUTH BUTTONS */}
        {!user ? (

          <div className='hidden md:flex items-center gap-3'>

            <button
              onClick={() => openSignIn()}
              className='text-sm font-medium text-gray-300 hover:text-white transition'
            >
              Sign in
            </button>

            <PrimaryButton
              onClick={() => openSignUp()}
              className='hidden sm:inline-block'
            >
              Get Started
            </PrimaryButton>

          </div>

        ) : (

          <div className='flex items-center gap-2'>

            {/* CREDITS */}
            <GhostButton
              onClick={() => navigate('/plans')}
              className='border-none text-gray-300 sm:py-1.5'
            >
              Credits: {credits !== null ? credits : '...'}
            </GhostButton>

            {/* USER MENU */}
            <UserButton afterSignOutUrl='/'>

              <UserButton.MenuItems>

                <UserButton.Action
                  label='Generate'
                  labelIcon={<SparkleIcon size={14} />}
                  onClick={() => navigate('/generate')}
                />

                <UserButton.Action
                  label='My Generations'
                  labelIcon={<FolderEditIcon size={14} />}
                  onClick={() => navigate('/my-generations')}
                />

                <UserButton.Action
                  label='Community'
                  labelIcon={<GalleryHorizontalEnd size={14} />}
                  onClick={() => navigate('/community')}
                />

                <UserButton.Action
                  label='Plans'
                  labelIcon={<DollarSignIcon size={14} />}
                  onClick={() => navigate('/plans')}
                />

                <UserButton.Action
                  label='Guide to use this app'
                  labelIcon={<SparkleIcon size={14} />}
                  onClick={() => navigate('/guide')}
                />

              </UserButton.MenuItems>

            </UserButton>

          </div>

        )}

        {/* MOBILE MENU BUTTON */}
        {!user && (
          <button
            onClick={() => setIsOpen(!isOpen)}
            className='md:hidden'
          >
            <MenuIcon className='size-6 text-white' />
          </button>
        )}

      </div>

      {/* MOBILE MENU */}
      <div
        className={`flex flex-col items-center justify-center gap-6 text-lg font-medium fixed inset-0 bg-black/40 backdrop-blur-md z-50 transition-all duration-300 ${isOpen
            ? "translate-x-0"
            : "translate-x-full"
          }`}
      >

        {navLinks.map((link) => (
          <Link
            key={link.name}
            to={link.href}
            onClick={() => setIsOpen(false)}
          >
            {link.name}
          </Link>
        ))}

        <button
          onClick={() => {
            openSignIn();
            setIsOpen(false);
          }}
          className='font-medium text-gray-300 hover:text-white transition'
        >
          Sign in
        </button>

        <PrimaryButton
          onClick={() => {
            openSignUp();
            setIsOpen(false);
          }}
        >
          Get Started
        </PrimaryButton>

        {/* CLOSE BUTTON */}
        <button
          onClick={() => setIsOpen(false)}
          className="rounded-md bg-white p-2 text-gray-800 active:scale-95 transition"
        >
          <XIcon />
        </button>

      </div>

    </motion.nav>
  );
}