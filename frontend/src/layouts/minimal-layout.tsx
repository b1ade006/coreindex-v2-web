import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'

function MinimalLayout () {
  return (
    <div className="min-h-screen flex flex-col selection:bg-[#0071e3]/10 selection:text-[#0071e3]">
      <main className="flex-grow">
        <Suspense fallback={
          <div className="min-h-screen flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0071e3]"></div>
          </div>
        }>
          <Outlet />
        </Suspense>
      </main>
    </div>
  )
}

export default MinimalLayout
