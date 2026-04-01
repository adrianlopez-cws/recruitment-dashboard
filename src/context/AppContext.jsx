import React, { createContext, useContext, useState } from 'react'
import { initialClients, initialJobs } from '../data/mockClients.js'
import { runMatching } from '../utils/matchingAlgorithm.js'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [clients, setClients] = useState(initialClients)
  const [jobs, setJobs] = useState(initialJobs)

  // --- Client CRUD ---
  function addClient(data) {
    const newClient = { ...data, id: `c${Date.now()}`, createdAt: today() }
    setClients(prev => [newClient, ...prev])
    return newClient
  }

  function updateClient(id, data) {
    setClients(prev => prev.map(c => (c.id === id ? { ...c, ...data } : c)))
  }

  function deleteClient(id) {
    setClients(prev => prev.filter(c => c.id !== id))
    setJobs(prev => prev.filter(j => j.clientId !== id))
  }

  // --- Job CRUD ---
  function addJob(data) {
    const newJob = {
      ...data,
      id: `jd${Date.now()}`,
      status: 'Draft',
      matchResults: null,
      matchedProfileId: null,
      manualMatchOverride: null,
      createdAt: today(),
      updatedAt: today(),
    }
    setJobs(prev => [newJob, ...prev])
    return newJob
  }

  function updateJob(id, data) {
    setJobs(prev =>
      prev.map(j => (j.id === id ? { ...j, ...data, updatedAt: today() } : j))
    )
  }

  function deleteJob(id) {
    setJobs(prev => prev.filter(j => j.id !== id))
  }

  // --- Matching ---
  function computeMatching(jobId) {
    const job = jobs.find(j => j.id === jobId)
    if (!job) return
    const matchResults = runMatching(job)
    updateJob(jobId, { matchResults, status: 'Matched' })
  }

  function acceptMatch(jobId, profileId, finalScore) {
    updateJob(jobId, {
      matchedProfileId: profileId,
      manualMatchOverride: finalScore,
      status: 'Report Ready',
    })
  }

  return (
    <AppContext.Provider
      value={{
        clients,
        jobs,
        addClient,
        updateClient,
        deleteClient,
        addJob,
        updateJob,
        deleteJob,
        computeMatching,
        acceptMatch,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}

function today() {
  return new Date().toISOString().slice(0, 10)
}
