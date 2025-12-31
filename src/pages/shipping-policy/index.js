import Meta from '../../components/Meta'
import ProtectShipping from './ProtectShipping'
import { Container, CssBaseline } from '@mui/material'
import ShippingPolicyPage from '../../components/shipping-policy/ShippingPolicyPage'
import { useSelector } from 'react-redux'

const index = ({ configData: propConfigData }) => {
    const globalState = useSelector((state) => state.global)
    const reduxConfigData = globalState?.configData
    const configData = propConfigData || reduxConfigData
    return (
        <>
            <Meta title={`Shipping Policy - ${configData?.business_name}`} />
            <CssBaseline />
            <Container
                maxWidth="lg"
                sx={{ mb: { xs: '72px', md: '0' } }}
                paddingTop="1rem"
            >
                <ProtectShipping>
                    <ShippingPolicyPage configData={configData} />
                </ProtectShipping>
            </Container>
        </>
    )
}

export default index
