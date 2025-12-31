import CssBaseline from '@mui/material/CssBaseline'
import { useRouter } from 'next/router'
import React, { useEffect, useState } from 'react'
import CustomContainer from '../../components/container'
import { useSelector } from 'react-redux'
import Meta from '../../components/Meta'
import DeliveryManComponent from '../../components/deliveryman-registration/DeliveryManComponent'

const Index = ({ configData: propConfigData, landingPageData }) => {
    const globalState = useSelector((state) => state.global)
    const reduxConfigData = globalState?.configData
    const configData = propConfigData || reduxConfigData
    const router = useRouter()

    return (
        <>
            <CssBaseline />
            <Meta
                title={`Deliveryman Registration - ${configData?.business_name}`}
            />
            <CustomContainer>
                <DeliveryManComponent
                    configData={configData}
                    landingPageData={landingPageData}
                />
            </CustomContainer>
        </>
    )
}

export default Index
