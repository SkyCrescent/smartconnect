"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [values, setValues] = useState({
    username: "",
    password: "",
  });
  const [errors, setErrors] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();


  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "nom"  ) {
     let cleanedAddress = value.replace(/[^\w\s]/gi, '');
      setValues({ ...values, username: cleanedAddress });
    }else if(name === "password"){
      let cleanedAddress = value.replace(/[^\w\s]/gi, '');
      setValues({ ...values, password: cleanedAddress });
    }
};


  const handleSubmit = (e) => {
    if(values.username.trim() === "" || values.password.trim() === "" ){
      setErrors(true)
    }else if (values.username === "Orion" && values.password === "78945") {
      setErrors(false)
      router.push("/home");
    }else if (values.username !== "Orion" && values.password !== "78945") {
      setErrors(true)
    } else {
      setValues({ username: "", password: "" });
      setErrors(false)
    }
  };



  return (
      <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-violet-700 via-purple-500 to-white px-4">
        <div className="w-full max-w-md backdrop-blur-lg bg-white/20 border border-white/30 shadow-2xl rounded-3xl p-8">

          {/* LOGO */}
          <div className="flex justify-center mb-6">
            <div
                className="
              w-24
              h-24
              rounded-full
              bg-white/30
              border
              border-white/40
              flex
              items-center
              justify-center
              overflow-hidden
              shadow-lg
            "
            >
              {/* REMPLACE PAR TON IMAGE */}
              <img
                  src="/sky.jpg"
                  alt="Logo"
                  className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* TITRE */}
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold text-white">
              Salut Sky 😅
            </h1>

            <p className="text-white/80 mt-2 text-sm">
              Accede à ton espace personnel
            </p>
          </div>

          {/* FORMULAIRE */}
          <div className="space-y-5">

            {/* INPUT NOM */}
            <div className="relative">

              <input
                  name="nom"
                  type="text"
                  onChange={handleChange}
                  value={values.username}
                  placeholder=" "
                  className="
      peer
      w-full
      px-4
      pt-6
      pb-2
      rounded-xl
      bg-white/80
      outline-none
      border border-transparent
      focus:border-violet-800
      transition
    "
              />

              <label
                  className=" absolute left-4 top-4 text-gray-500 text-sm transition-all pointer-events-none peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:-top-5 peer-focus:text-sm peer-focus:text-white peer-not-placeholder-shown:top-2 peer-not-placeholder-shown:text-xs "
              >
                Nom
              </label>

            </div>

            {/* INPUT MOT DE PASSE */}
            <div className="relative">

              <input
                  name="password"
                  onChange={handleChange}
                  value={values.password}
                  type={showPassword ? "text" : "password"}
                  placeholder=" "
                  className="
      peer
      w-full
      text-black
      px-4
      pt-6
      pb-2
      rounded-xl
      bg-white/80
      outline-none
      border border-transparent
      focus:border-violet-800
      transition
    "
              />

              <label
                  className=" absolute left-4 top-4 text-gray-500 text-sm transition-all pointer-events-none peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:-top-5 peer-focus:text-sm peer-focus:text-white peer-not-placeholder-shown:top-2 peer-not-placeholder-shown:text-xs "

              >
                Mot de passe
              </label>

              {/* OEIL */}
              <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="
      absolute
      right-4
      top-1/2
      -translate-y-1/2
      text-violet-700
      hover:scale-110
      transition
    "
              >
                {showPassword ? (
                    <EyeOff size={22}/>
                ) : (
                    <Eye size={22}/>
                )}
              </button>

            </div>
            {/* BOUTON */}
            <button
                onClick={() => {
                  handleSubmit();
                }}
                className="
              w-full
              py-3
              rounded-2xl
              bg-violet-700
              hover:bg-violet-800
              text-white
              font-semibold
              transition-all
              duration-300
              shadow-lg
              hover:scale-[1.02]
              active:scale-[0.98]
            "
            >
              Se connecter
            </button>
          </div>

          {/* TEXTE BAS */}
          <p className="text-center text-black text-xs mt-8 leading-relaxed">
            Ma plateforme perso, sécurisée pour gérer vos facilement où que je sois.

            <span className="block mt-2">
    CopyRight by SkyTechnologies
  </span>
          </p>
          {
              errors && (
                  <p className="text-center text-red-500 text-xs mt-1 leading-relaxed">Infos mis vide incorrect
                    reprend,Sky</p>
              )
          }
        </div>
      </main>
  )
      ;
}