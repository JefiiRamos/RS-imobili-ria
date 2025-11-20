import { Suspense } from 'react'
import ContactFormWrapper from './contact-form-wrapper'

export default function Page() {
  return (
    <Suspense fallback={<div>Carregando...</div>}>
      <ContactFormWrapper />
    </Suspense>
  )
}
