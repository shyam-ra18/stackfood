import React, { useEffect } from 'react'
import { useRouter } from 'next/router'
import { useQuery } from 'react-query'
import { OrderApi } from '@/hooks/react-query/config/orderApi'
import Meta from '../../components/Meta'
import { useSelector } from 'react-redux'
import { Container, CssBaseline } from '@mui/material'
import TrackingPage from '../../components/order-tracking/TrackingPage'
import { getGuestId } from '@/components/checkout-page/functions/getGuestUserId'

const index = ({ configData: propConfigData }) => {
    const globalState = useSelector((state) => state.global)
    const reduxConfigData = globalState?.configData
    const configData = propConfigData || reduxConfigData
    const router = useRouter()
    const { id } = router.query
    const { guestUserInfo } = useSelector((state) => state.guestUserInfo)
    const guestId = getGuestId()
    const { data, refetch, isLoading, isFetching } = useQuery(
        [`category-tracking`, id],
        () =>
            OrderApi.orderTracking(
                id,
                guestUserInfo?.contact_person_number,
                guestId
            ),
        {
            enabled: !!id
        }
    )
    useEffect(() => {
        if (id) {
            refetch()
        }
    }, [id])

    return (
        <div className="div">
            <Meta title={`Orders Tracking - ${configData?.business_name}`} />
            <CssBaseline />
            <Container maxWidth="lg" sx={{ mb: { xs: '72px', md: '0' } }}>
                {!isLoading && <TrackingPage data={data?.data} />}
            </Container>
        </div>
    )
}

export default index
