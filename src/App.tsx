import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router'
import { RootLayout } from '@/components/layout/RootLayout'
import ComingSoonPage from '@/pages/ComingSoonPage'

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<RootLayout />}>
      <Route index lazy={() => import('@/pages/HomePage')} />
      <Route path="product/:slug" lazy={() => import('@/pages/ProductPage')} />

      <Route path="deals" element={<ComingSoonPage title="Deals" />} />
      <Route path="brands" element={<ComingSoonPage title="Brands" />} />
      <Route path="search" element={<ComingSoonPage title="Search" />} />
      <Route path="cart" element={<ComingSoonPage title="Cart" />} />
      <Route path="wishlist" element={<ComingSoonPage title="Wishlist" />} />
      <Route path="checkout" element={<ComingSoonPage title="Checkout" />} />
      <Route path="track-order" element={<ComingSoonPage title="Track your order" />} />

      {/* Dynamic routes. React Router ranks the static paths above first. */}
      <Route path=":category" lazy={() => import('@/pages/CategoryPage')} />
      <Route path=":category/:brandSlug" lazy={() => import('@/pages/BrandListingPage')} />
      <Route path="*" lazy={() => import('@/pages/NotFoundPage')} />
    </Route>,
  ),
)

export default function App() {
  return <RouterProvider router={router} />
}