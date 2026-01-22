import { useState, useCallback } from 'react'
import { Inquiry, Provider } from '../types'

export function useInquiries () {
  const [inquiries, setInquiries] = useState<Inquiry[]>([])

  const addInquiry = useCallback((inquiry: Inquiry) => {
    setInquiries(prev => [inquiry, ...prev])
  }, [])

  const addMultipleInquiries = useCallback((providers: Provider[], projectData: any) => {
    const newInquiries: Inquiry[] = providers.map(provider => ({
      id: `inq-${Date.now()}-${provider.id}`,
      providerId: provider.id,
      providerName: provider.name,
      providerLogo: provider.logo,
      project: projectData.projectName,
      date: 'Just now',
      status: 'Awaiting Response',
      budget: projectData.budget,
      brief: projectData.projectBrief,
      timeline: projectData.timeline
    }))

    setInquiries(prev => [...newInquiries, ...prev])
  }, [])

  const removeInquiry = useCallback((id: string) => {
    setInquiries(prev => prev.filter(inq => inq.id !== id))
  }, [])

  return {
    inquiries,
    setInquiries,
    addInquiry,
    addMultipleInquiries,
    removeInquiry
  }
}
