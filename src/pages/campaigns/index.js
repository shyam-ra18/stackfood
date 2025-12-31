import React from 'react'
import CampaignsPage from '../../components/products-page/CampaignsPage'
import {
    CustomPaperBigCard,
    CustomStackFullWidth,
} from "@/styled-components/CustomStyles.style"
import Meta from '../../components/Meta'
import { useTranslation } from 'react-i18next'
import CustomPageTitle from '../../components/CustomPageTitle'
import { landingPageApi } from "@/components/landingpage/Api"
import { CustomHeader } from "@/api/Headers"
import CustomContainer from '../../components/container'

import { useSelector } from 'react-redux'

const index = ({ configData: propConfigData, landingPageData: propLandingPageData, pathName: propPathName }) => {
    const { t } = useTranslation()
    const globalState = useSelector((state) => state.global)
    const reduxConfigData = globalState?.configData
    const configData = propConfigData || reduxConfigData
    const landingPageData = propLandingPageData || null
    const pathName = propPathName || ''
    return (
        <CustomContainer>
            <CustomStackFullWidth marginBottom="1.6rem">
                <CustomPaperBigCard
                    padding="1rem"
                    sx={{ marginTop: '1rem', minHeight: '70vh' }}
                >
                    <Meta
                        title={`${t('Campaigns')} on ${configData?.business_name
                            }`}
                        ogImage={landingPageData ? `${configData?.base_urls?.react_landing_page_images}/${landingPageData?.banner_section_full?.banner_section_img_full}` : ''}
                        pathName={pathName}
                    />
                    <CustomStackFullWidth spacing={2}>
                        <CustomPageTitle title={t('Special Food Offers')} />
                        <CampaignsPage />
                    </CustomStackFullWidth>
                </CustomPaperBigCard>
            </CustomStackFullWidth>
        </CustomContainer>
    )
}

export default index
