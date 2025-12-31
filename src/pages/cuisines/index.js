import React from 'react'
import { landingPageApi } from '@/components/landingpage/Api'
import Meta from '../../components/Meta'
import { t } from 'i18next'
import AllCuisines from '../../components/cuisines-page/AllCuisines'

import { useSelector } from 'react-redux'

const Index = ({ configData: propConfigData, landingPageData: propLandingPageData, pathName: propPathName }) => {
    const globalState = useSelector((state) => state.global)
    const reduxConfigData = globalState?.configData
    const configData = propConfigData || reduxConfigData
    const landingPageData = propLandingPageData || null
    const pathName = propPathName || ''
    return (
        <>
            <Meta
                title={`${t('Categories')} on ${configData?.business_name}`}
                ogImage={landingPageData ? `${configData?.base_urls?.react_landing_page_images}/${landingPageData?.banner_section_full?.banner_section_img_full}` : ''}
                pathName={pathName}
            />
            <AllCuisines />
        </>
    )
}

export default Index
