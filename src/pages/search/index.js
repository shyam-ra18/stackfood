import React from 'react'
import { CustomHeader } from '@/api/Headers'
import HeroSectionWithSearch from '../../components/home/hero-section-with-search'
import { useRouter } from 'next/router'
import ProductSearchPage from '../../components/products-page/ProductSearchPage'
import CustomContainer from '../../components/container'
import ScrollToTop from '../../components/scroll-top/ScrollToTop'
import HomeGuard from '../../components/home-guard/HomeGuard'

import { useSelector } from 'react-redux'

const SearchPage = ({ configData: propConfigData }) => {
    const globalState = useSelector((state) => state.global)
    const reduxConfigData = globalState?.configData
    const configData = propConfigData || reduxConfigData
    const router = useRouter()
    const { query } = router.query
    return (
        <>
            <HomeGuard>
                <ScrollToTop />
                <HeroSectionWithSearch query={query} />
                <CustomContainer>
                    <ProductSearchPage query={query} configData={configData} />
                </CustomContainer>
            </HomeGuard>
        </>
    )
}

export default SearchPage
