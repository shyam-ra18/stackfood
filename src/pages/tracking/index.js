import React from 'react'
import { Container, Stack } from '@mui/material'

import Meta from '../../components/Meta'
import { CustomHeader } from '@/api/Headers'
import TrackOrderInput from '../../components/Track-order/TrackOrderInput'
import HomeGuard from '../../components/home-guard/HomeGuard'
import { useSelector } from 'react-redux'

const index = ({ configData: propConfigData }) => {
    const globalState = useSelector((state) => state.global)
    const reduxConfigData = globalState?.configData
    const configData = propConfigData || reduxConfigData
    return (
        <div className="div">
            <HomeGuard>
                <Meta title={`Order Tracking - ${configData?.business_name}`} />
                <Container maxWidth="lg" sx={{ mb: { xs: '72px', md: '0' } }}>
                    <Stack mt={{ xs: '20px', md: '80px' }} minHeight="500px">
                        <TrackOrderInput configData={configData} />
                    </Stack>
                </Container>
            </HomeGuard>
        </div>
    )
}

export default index
