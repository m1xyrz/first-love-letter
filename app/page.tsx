"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function LoveLetterWeb() {
  const [isOpen, setIsOpen] = useState(false)
  const [showSpam, setShowSpam] = useState(false)
  const [spamCount, setSpamCount] = useState(0)

  // Menggunakan useRef untuk menyimpan instance audio agar tidak ter-recreate saat render
  const audioRef = useRef<HTMLAudioElement | null>(null)

  // Inisialisasi audio di client-side
  useEffect(() => {
    if (typeof window !== "undefined") {
      const audio = new Audio("/tracks/what-if-we.mp3")
      audio.loop = true
      // Menurunkan volume sedikit agar tidak terlalu mengagetkan (opsional)
      audio.volume = 0.7
      audioRef.current = audio
    }

    // Cleanup: Matikan musik jika komponen diunmount
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
      }
    }
  }, [])

  // Fungsi untuk membuka surat SEKALIGUS menyalakan musik
  const handleOpenLetter = () => {
    setIsOpen(true)

    // Browser mobile MENGIZINKAN audio play jika dipicu langsung oleh interaksi user (click)
    if (audioRef.current) {
      audioRef.current.play().catch((err) => {
        console.log("Autoplay diblokir browser atau file tidak ditemukan:", err)
      })
    }
  }

  // Fungsi untuk menutup surat dan mematikan musik
  const handleCloseLetter = () => {
    setIsOpen(false)
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0 // Reset ke detik awal
    }
  }

  const handleSpamButton = () => {
    setSpamCount((prev) => prev + 1)
    if (!showSpam) setShowSpam(true)
  }

  const getSpamText = () => {
    if (spamCount < 3) return "Dibilang jangan diklik kocak! 😡"
    if (spamCount < 6) return "Jir larangan adalah perintah nih 💅"
    return "Dahlah emang dasarnya bandel! 😂❤️"
  }

  return (
    <div className="min-h-[100svh] w-full bg-gradient-to-b from-pink-100 to-rose-200 flex flex-col items-center justify-between p-4 md:p-6 font-sans antialiased text-slate-800 selection:bg-rose-300 overflow-x-hidden">
      {/* HEADER UTAMA */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center pt-4 pb-2 w-full"
      >
        <h1 className="text-2xl md:text-4xl font-extrabold text-rose-600 drop-shadow-sm tracking-tight px-2">
          Special Message, for Someone Special! 💌
        </h1>
        <p className="text-xs md:text-sm text-rose-500 mt-1 italic font-medium">
          Untuk Rowra 😊
        </p>
      </motion.div>

      {/* KOTAK SURAT / AMPLOP INTERAKTIF */}
      <div className="w-full max-w-xl bg-white/85 backdrop-blur-md rounded-2xl shadow-xl border border-pink-200 p-5 md:p-8 relative my-auto flex flex-col justify-center min-h-[350px] transition-all">
        {!isOpen ? (
          /* TAMPILAN SEBELUM DIBUKA */
          <motion.div
            className="flex flex-col items-center py-8 text-center"
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
          >
            <span className="text-6xl md:text-7xl mb-5 animate-bounce select-none">
              ✉️
            </span>
            <p className="text-sm md:text-base text-slate-600 mb-6 font-medium px-4 leading-relaxed">
              Pasti liat ini udah kepo banget kan? 😋
            </p>
            <button
              onClick={handleOpenLetter}
              className="w-full sm:w-auto px-8 py-3.5 bg-rose-500 hover:bg-rose-600 text-white font-bold rounded-full shadow-lg transition-all transform active:scale-95 text-base"
            >
              Gih Buka Suratnya! ✨
            </button>
            <p className="text-[11px] md:text-xs text-rose-400/90 mt-4 italic">
              💡 Tips: Pakai earphone biar lebih dapet vibes-nya
            </p>
          </motion.div>
        ) : (
          /* ISI SURAT SETELAH DIBUKA */
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="space-y-4 md:space-y-5 text-sm md:text-base leading-relaxed text-slate-700 font-normal overflow-y-auto max-h-[60vh] pr-1 scrollbar-thin"
          >
            {/* INDIKATOR MUSIK */}
            <div className="flex items-center gap-2 text-[11px] md:text-xs bg-rose-100 text-rose-600 px-3 py-1.5 rounded-full w-fit animate-pulse font-medium select-none sticky top-0 bg-rose-100/90 backdrop-blur-sm z-10 shadow-sm">
              <span>🎵</span>
              <span className="truncate max-w-[200px] sm:max-w-none">
                Now Playing: Emi Choi - what if we?
              </span>
            </div>

            <div className="border-b border-pink-100 pb-3">
              <h2 className="text-lg md:text-xl font-bold text-rose-600">
                Halo Selamat Malam Rowr ! 🦖
              </h2>
            </div>

            <p className="italic text-slate-500 text-xs md:text-sm">
              Izin sekali-kali kasih long text curhatan isi hati yaaa wkwkwkwk
            </p>

            <p>
              Pertama aku pengen minta maaf sebelumnya kalo selama aku kenal
              kamu ada kata-kata atau sikap dari aku yg kurang pas buat kamu dan
              aku juga pengen sekaligus berterimakasih karena selalu ditemani
              main. Jujur kamu dateng disaat lagi sedih masalah percintaan dan
              perdramaan gajelas di Hato.
            </p>

            <p>
              Sebenernya niat awal aku main Hato cuma buat <em>have fun</em> dan
              sama sekali gaada niatan buat kaya cari jodoh gitu dan Hato ril
              beneran game social pertama aku. Aku selalu menganggap kaya
              menjalin hubungan di game merupakan hal bodoh, karena emang
              dasarnya aku emang lagi fase menutup hati karena yg aku rasain
              energi aku buat menjalin hubungan kaya lagi habis-habisnya dan
              mungkin aku emang blm berpengalaman dan terlalu arogan buat
              billing seperti itu tanpa mikirin dari sudut pandang atau tujuan
              orang lain..
            </p>

            <div className="bg-rose-50/70 p-3.5 md:p-4 rounded-xl border-l-4 border-rose-400 text-slate-800 font-medium shadow-sm">
              Semua itu bener bener berubah sejak kedatanganmu, setiap mabar,
              setiap obrolan demi obrolan jujur aku ngerasa kaya lagi ngobrol
              sama diri sendiri dan selalu menikmati setiap momen mabar sama
              kamu. Jujur aku awalnya selalu menahan-nahan buat fokus ke niat
              awal aku main. Tapi beneran susah ditahan kaya ada rasa yang
              menggebu-gebu timbul di hati setiap harinya. Dan akhirnya aku pun
              harus mengakui kayanya aku ada rasa nyaman dan seperti sedang
              jatuh cinta banget asli. 🫣
            </div>

            <p>
              Saat aku melakukan aktifitas apapun itu, gatau kenapa kaya
              terbayang-bayang muncul kata kata{" "}
              <strong className="text-rose-600">&ldquo;what if ?&rdquo;</strong>
              , selalu kaya ngebayangin melakukan segala hal sama kamu kayanya
              bakal nyaman, cocok, dan asik. Dan jujur itu semua kaya bikin aku
              sangat-sangat semangat kaya menumukan sesuatu yg memantik api di
              dalam diri aku lagi dan kaya nemuin alasan lagi buat nyalain mode
              ambisku plus nemuin hal yang wajib banget di perjuangkan.
            </p>

            <p>
              Aku tau aku nelen ludahku sendiri. Tapi asli rasa ini gabisa
              dibohongi <em>deym</em>. Aku harap kamu juga ngerasain yang sama
              dengan apa yg aku rasain,{" "}
              <strong className="text-rose-600">
                I swear it will be a very-very cutest love story ever in my life
                xd
              </strong>
              . Siapa sangka ada cerita cinta yang bermula dengan kaya gini wkw.
            </p>

            {/* SIGN OFF */}
            <div className="pt-4 border-t border-pink-100 flex flex-col items-end text-right">
              <span className="text-xs text-slate-500">
                Your biggest What If,
              </span>
              <span className="text-xl md:text-2xl font-black text-rose-600 tracking-wider mt-0.5">
                XY
              </span>
            </div>

            {/* TOMBOL TUTUP */}
            <div className="pt-2 flex justify-center">
              <button
                onClick={handleCloseLetter}
                className="text-[11px] md:text-xs text-rose-400 hover:underline active:text-rose-600 p-2"
              >
                Tutup Surat & Matikan Musik
              </button>
            </div>
          </motion.div>
        )}
      </div>

      {/* EASTER EGG BUTTON */}
      <div className="w-full pt-2 pb-4 flex flex-col items-center gap-2.5">
        <button
          onClick={handleSpamButton}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-900 active:bg-slate-950 text-white text-xs rounded-lg shadow-md transition-all active:scale-95 select-none"
        >
          🚨 JANGAN DIKLIK PLZ!
        </button>

        <div className="h-6 flex items-center justify-center">
          <AnimatePresence mode="wait">
            {showSpam && (
              <motion.p
                key={spamCount}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                className="text-[11px] font-bold text-rose-700 bg-white/60 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm"
              >
                {getSpamText()}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
