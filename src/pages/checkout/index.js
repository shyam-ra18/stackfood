import React, { useEffect } from 'react'
import CheckOut from '../../components/checkout-page/CheckOut'
import Meta from '../../components/Meta'
import { Container, CssBaseline } from '@mui/material'
import {
    CustomPaperBigCard,
    CustomStackFullWidth,
} from '@/styled-components/CustomStyles.style'
import Router, { useRouter } from 'next/router'
import { useSelector } from 'react-redux'
import CustomContainer from '../../components/container'
import HomeGuard from '../../components/home-guard/HomeGuard'
const CheckoutLayout = ({ configdata }) => {
    const { cartList } = useSelector((state) => state.cart)
    const { token } = useSelector((state) => state.userToken)
    const router = useRouter()
    const { page, isDineIn } = router.query
    const globalState = useSelector((state) => state.global)
    const configData = globalState?.configData

    return (
        <>
            <HomeGuard from="checkout" page={page}>
                <CssBaseline />
                <CustomContainer>
                    <CustomStackFullWidth sx={{ marginTop: '5rem' }}>
                        <Meta
                            title={`Checkout on ${configData?.business_name}`}
                            description=""
                            keywords=""
                        />
                        {page === 'campaign' && <CheckOut />}
                        {page !== 'campaign' && cartList?.length > 0 && (
                            <CheckOut isDineIn={isDineIn} />
                        )}
                    </CustomStackFullWidth>
                </CustomContainer>
            </HomeGuard>
        </>
    )
}
export default CheckoutLayout
