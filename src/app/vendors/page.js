import { Suspense } from "react"
import VendorsContent from "./VendorsContent"

export default function VendorsPage() {
  return (
    <Suspense fallback={<p>Loading vendors...</p>}>
      <VendorsContent />
    </Suspense>
  )
}