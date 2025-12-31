import React from 'react'
import dynamic from 'next/dynamic'
import { Container, CssBaseline } from '@mui/material'
import { useSelector } from 'react-redux'
import Meta from '../../components/Meta'
import Privacypolicy from '../../components/privacy-policy/Privacypolicy'

const index = ({ configData: propConfigData }) => {
    const globalState = useSelector((state) => state.global)
    const reduxConfigData = globalState?.configData
    const configData = propConfigData || reduxConfigData
    return (
        <div className="div">
            <Meta title={`Privacy Policy - ${configData?.business_name}`} />
            <CssBaseline />
            <Container
                maxWidth="lg"
                sx={{ mb: { xs: '72px', md: '0' } }}
                paddingTop="1rem"
            >
                <Privacypolicy configData={configData} />
            </Container>
        </div>
    )
}

export default index
