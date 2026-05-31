"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Loader from "./Loader"

export default function PageWrapper({ children }: { children: React.ReactNode }) {
  // Show loader only once per session
  const [loading, setLoading] = useState(true)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const alreadyLoaded = sessionStorage.getItem("melius-loaded")
    if (alreadyLoaded) {
      setLoading(false)
    }
  }, [])

  function handleLoaderComplete() {
    sessionStorage.setItem("melius-loaded", "1")
    setLoading(false)
  }

  if (!mounted) {
    // Prevent flash — render nothing until we know if loader is needed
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
