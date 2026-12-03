  import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router'
  import { MotionConfig } from 'motion/react'
  import { RootLayout } from '@/components/layout/RootLayout'
  import ComingSoonPage from '@/pages/ComingSoonPage'
  import { ApiError } from '@/api/client'
  import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60_000,
        retry: (failureCount, error) =>
          !(error instanceof ApiError && error.status >= 400 && error.status < 500) && failureCount < 1,
      },
    },
  })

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

        <Route path="brands/:brandSlug" lazy={() => import('@/pages/BrandPage')} />
        <Route path=":category" lazy={() => import('@/pages/CategoryPage')} />
        <Route path=":category/:brandSlug" lazy={() => import('@/pages/BrandListingPage')} />
        <Route path="*" lazy={() => import('@/pages/NotFoundPage')} />
      </Route>,
    ),
  )

  export default function App() {
    return(
      <QueryClientProvider client={queryClient}> 
         <MotionConfig reducedMotion="user">
            <RouterProvider router={router} />
          </MotionConfig>
      </QueryClientProvider>
    )
  }