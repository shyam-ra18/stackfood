import React from 'react'
import Restaurant from '../../components/restaurant-page/Restaurant'
import Meta from '../../components/Meta'
import PushNotificationLayout from '../../components/PushNotificationLayout'
import { landingPageApi } from "@/components/landingpage/Api"
import { useTranslation } from 'react-i18next'

import HomeGuard from "../../components/home-guard/HomeGuard";

import { useSelector } from 'react-redux'

const index = ({ configData: propConfigData, landingPageData: propLandingPageData, pathName: propPathName }) => {
    const { t } = useTranslation()
    const globalState = useSelector((state) => state.global)
    const reduxConfigData = globalState?.configData
    const configData = propConfigData || reduxConfigData
    const landingPageData = propLandingPageData || null
    const pathName = propPathName || ''
    return (
        <div className="div">
            <HomeGuard>
                <Meta
                    title={`${t('Restaurants')} ${t('on')} ${configData?.business_name
                        }`}
                    ogImage={landingPageData ? `${configData?.base_urls?.react_landing_page_images}/${landingPageData?.banner_section_full?.banner_section_img_full}` : ''}
                    pathName={pathName}
                />
                <PushNotificationLayout>
                    <Restaurant />
                </PushNotificationLayout>
            </HomeGuard>
        </div>
    )
}

export default index
