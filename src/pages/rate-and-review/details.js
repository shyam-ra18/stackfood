import React from 'react'
import Meta from '../../components/Meta'
import { Container, CssBaseline } from '@mui/material'
import RateAndReview from '../../components/rate-and-review/RateAndReview'

import { useSelector } from 'react-redux'

const index = ({ configData: propConfigData }) => {
    const globalState = useSelector((state) => state.global)
    const reduxConfigData = globalState?.configData
    const configData = propConfigData || reduxConfigData
    return (
        <>
            <Meta title={`Rate and Review - ${configData?.business_name}`} />
            <CssBaseline />
            <Container
                maxWidth="lg"
                sx={{ minHeight: '80vh', mb: { xs: '72px', md: '0' } }}
            >
                <RateAndReview />
            </Container>
        </>
    )
}

export default index
