import React from 'react'
import { Button } from './ui/button'
import { NavLink } from 'react-router'

function Oauth2Buttons() {
  return (
   <div className="grid grid-cols-2 gap-3 sm:gap-4 w-full">
  <NavLink
    to={`${import.meta.env.VITE_BASE_URL || "http://localhost:8083"}/oauth2/authorization/google`}
    className="min-w-0"
  >
    <Button
      type="button"
      variant="outline"
      className="cursor-pointer h-12 w-full gap-2 rounded-xl border-border bg-card/50 font-semibold hover:border-violet-500/40 hover:bg-muted sm:px-4"
    >
          {/* Google logo */}


          <svg
            viewBox="0 0 48 48"
            className="h-[18px] w-[18px]"
            aria-hidden="true"
          >
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z" />
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.75 7.18l7.73 6C44.42 38.05 46.98 31.8 46.98 24.55Z" />
            <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.6.28-3.14.78-4.59l-7.98-6.19A23.92 23.92 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78l7.97-6.19Z" />
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.14 1.45-4.89 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.97 6.19C6.51 42.62 14.62 48 24 48Z" />
          </svg>

          Google
    </Button>
  </NavLink>

  <NavLink
    to={`${import.meta.env.VITE_BASE_URL || "http://localhost:8083"}/oauth2/authorization/github`}
    className="min-w-0"
  >
    <Button
      type="button"
      variant="outline"
      className="cursor-pointer h-12 w-full gap-2 rounded-xl border-border bg-card/50 font-semibold hover:border-violet-500/40 hover:bg-muted sm:px-4"
    >
          {/* github logo */}
          <svg
            viewBox="0 0 24 24"
            className="h-[18px] w-[18px] fill-current"
            aria-hidden="true"
          >
            <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-1.9c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.23-1.65-1.23-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.23-5.1 5.51.4.35.75 1.02.75 2.06v3.05c0 .3.2.65.76.54A11.1 11.1 0 0 0 12 .9Z" />
          </svg>


          GitHub
        </Button>
      </NavLink>


    </div>
  )
}

export default Oauth2Buttons
