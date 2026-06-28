import { BrowserRouter, Routes, Route } from 'react-router-dom'
import IndexPage from './Pages/IndexPage'
import Layout from './layouts/Layout'
import CountryDetail from './Pages/CountryDetail'

export default function AppRouter() {
    return (
        <BrowserRouter basename={import.meta.env.BASE_URL}>
            <Routes>
                <Route element={<Layout />}>
                    <Route path='/' element={<IndexPage />} />
                    <Route path='/country/:countryName' element={<CountryDetail />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}
