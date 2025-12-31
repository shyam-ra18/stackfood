import React from 'react'
import OrderDetail from '../../components/order-details/OrderDetail'
import { useSelector } from 'react-redux'
import Meta from '../../components/Meta'
import CustomContainer from '../../components/container'
import { Stack } from '@mui/material'
import { useRouter } from "next/router";

const index = ({ configData: propConfigData }) => {
    const globalState = useSelector((state) => state.global)
    const reduxConfigData = globalState?.configData
    const configData = propConfigData || reduxConfigData
    const router = useRouter()
    const { orderId } = router.query
    return (
        <div className="div">
            <Meta title={`Order details - ${configData?.business_name}`} />
            <CustomContainer>
                <Stack pt="60px">
                    <OrderDetail orderId={orderId} />
                </Stack>
            </CustomContainer>
        </div>
    )
}

export default index
