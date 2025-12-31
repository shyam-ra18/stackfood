import Meta from '../../components/Meta'
import React from 'react'
import ProtectCancellation from './ProtectCancellation'
import { Container, CssBaseline } from '@mui/material'
import CancellationPolicyPage from '../../components/cancellation-policy/CancellationPolicyPage'
import { useSelector } from 'react-redux'

const index = ({ configData: propConfigData }) => {
    const globalState = useSelector((state) => state.global)
    const reduxConfigData = globalState?.configData
    const configData = propConfigData || reduxConfigData
    return (
        <>
            <CssBaseline />
            <Meta
                title={`Cancellation policy - ${configData?.business_name}`}
            />
            <Container
                maxWidth="lg"
                sx={{ mb: { xs: '72px', md: '0' } }}
                paddingTop="1rem"
            >
                <ProtectCancellation>
                    <CancellationPolicyPage configData={configData} />
                </ProtectCancellation>
            </Container>
        </>
    )
}

export default index
