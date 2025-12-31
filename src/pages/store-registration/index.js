import React, { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import CssBaseline from '@mui/material/CssBaseline'
import { useSelector } from 'react-redux'
import Meta from '../../components/Meta'
import StoreRegistration from '../../components/store-resgistration'

const Index = ({ configData: propConfigData, landingPageData }) => {
    const { t } = useTranslation()
    const globalState = useSelector((state) => state.global)
    const reduxConfigData = globalState?.configData
    const configData = propConfigData || reduxConfigData
    // useScrollToTop()
    return (
        <>
            <CssBaseline />
            <Meta title={`Store registration - ${configData?.business_name}`} />
            <StoreRegistration configData={configData} />
        </>
    )
}

export default Index
