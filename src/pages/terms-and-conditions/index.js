import Meta from '../../components/Meta'
import { Container, CssBaseline } from '@mui/material'
import ConditionPage from '../../components/terms-condition/ConditionPage'
import { useSelector } from 'react-redux'

const index = ({ configData: propConfigData }) => {
    const globalState = useSelector((state) => state.global)
    const reduxConfigData = globalState?.configData
    const configData = propConfigData || reduxConfigData
    return (
        <>
            <Meta
                title={`Terms and conditions - ${configData?.business_name}`}
            />
            <CssBaseline />
            <Container maxWidth="lg" sx={{ mb: { xs: '72px', md: '0' } }}>
                <ConditionPage configData={configData} />
            </Container>
        </>
    )
}

export default index
