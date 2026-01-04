import { useState, useCallback } from 'react'

export function useModals () {
  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const [isProviderLoginOpen, setIsProviderLoginOpen] = useState(false)
  const [isReviewOpen, setIsReviewOpen] = useState(false)
  const [isInquiryOpen, setIsInquiryOpen] = useState(false)

  const openLogin = useCallback(() => setIsLoginOpen(true), [])
  const closeLogin = useCallback(() => setIsLoginOpen(false), [])
  
  const openProviderLogin = useCallback(() => setIsProviderLoginOpen(true), [])
  const closeProviderLogin = useCallback(() => setIsProviderLoginOpen(false), [])
  
  const openReview = useCallback(() => setIsReviewOpen(true), [])
  const closeReview = useCallback(() => setIsReviewOpen(false), [])
  
  const openInquiry = useCallback(() => setIsInquiryOpen(true), [])
  const closeInquiry = useCallback(() => setIsInquiryOpen(false), [])

  return {
    isLoginOpen,
    isProviderLoginOpen,
    isReviewOpen,
    isInquiryOpen,
    setIsLoginOpen,
    setIsProviderLoginOpen,
    setIsReviewOpen,
    setIsInquiryOpen,
    openLogin,
    closeLogin,
    openProviderLogin,
    closeProviderLogin,
    openReview,
    closeReview,
    openInquiry,
    closeInquiry
  }
}
