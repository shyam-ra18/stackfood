import React from 'react'
import TypeWiseResturant from '../../../components/type-wise-resturant-page/TypeWiseResturant'
import { landingPageApi } from '@/components/landingpage/Api'
import Meta from '../../../components/Meta'
import { useTranslation } from 'react-i18next'
import { CustomHeader } from '@/api/Headers'

import { useSelector } from 'react-redux'

const index = ({ configData: propConfigData, landingPageData: propLandingPageData, pathName: propPathName }) => {
    const { t } = useTranslation()
    const globalState = useSelector((state) => state.global)
    const reduxConfigData = globalState?.configData
    const configData = propConfigData || reduxConfigData
    const landingPageData = propLandingPageData || null
    const pathName = propPathName || ''
    return (
        <>
            <div className="div">
                <Meta
                    title={`${t('New')} ${t('on')} ${configData?.business_name
                        } `}
                    ogImage={landingPageData ? `${configData?.base_urls?.react_landing_page_images}/${landingPageData?.banner_section_full?.banner_section_img_full}` : ''}
                    pathName={pathName}
                />
                <TypeWiseResturant
                    restaurantType="latest"
                    title={`${t('New')} ${t('on')} ${configData?.business_name
                        } `}
                    description={`${t('New')} ${t('on')} ${configData?.business_name
                        } `}
                />
            </div>
        </>
    )
}

export default index
