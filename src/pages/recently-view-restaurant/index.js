import React from 'react'
import { CustomHeader } from '@/api/Headers'
import { landingPageApi } from '@/components/landingpage/Api'

import Meta from '../../components/Meta'
import { t } from 'i18next'

import RecentlyViewRestaurantsPage from '../../components/Recently-view-restaurants-page'

import { useSelector } from 'react-redux'

const Index = ({ configData: propConfigData, landingPageData: propLandingPageData, pathName: propPathName }) => {
    const globalState = useSelector((state) => state.global)
    const reduxConfigData = globalState?.configData
    const configData = propConfigData || reduxConfigData
    // landingPageData and pathName could also be fetched/set if needed, but for now we fallback gracefully
    const landingPageData = propLandingPageData || null
    const pathName = propPathName || ''

    return (
        <>
            <Meta
                title={`${t('Recently View Restaurant')} on ${configData?.business_name
                    }`}
                ogImage={landingPageData ? `${configData?.base_urls?.react_landing_page_images}/${landingPageData?.banner_section_full?.banner_section_img_full}` : ''}
                pathName={pathName}
            />
            <RecentlyViewRestaurantsPage />
        </>
    )
}

export default Index
