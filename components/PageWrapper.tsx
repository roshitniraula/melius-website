"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Loader from "./Loader"

export default function PageWrapper({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true)
  // mounted guard prevents a flash: on the server we don't know if sessionStorage
  // has the flag, so we render children hidden until the client check runs.
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Loader only plays once per browser session (tab close resets it).
    if (sessionStorage.getItem("melius-loaded")) {
      setLoading(false)
    }
  }, [])

  function handleLoaderComplete() {
    sessionStorage.setItem("melius-loaded", "1")
    setLoading(false)
  }

  if (!mounted) {
    return (
      <div style={{ visibility: "hidden" }}>
        {children}
      </div>
    )
  }

  return (
    <>
      {loading && <Loader onComplete={handleLoaderComplete} />}
      <motion.div
        initial={false}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.4 }}
      >
        {children}
      </motion.div>
    </>
  )
}
