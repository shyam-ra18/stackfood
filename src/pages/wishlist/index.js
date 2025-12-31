import React from 'react'
import WishList from '../../components/wishlist-page/WishList'
import Meta from '../../components/Meta'
import PushNotificationLayout from '../../components/PushNotificationLayout'
import { CustomHeader } from '@/api/Headers'

import { useSelector } from 'react-redux'

const index = ({ configData: propConfigData }) => {
    const globalState = useSelector((state) => state.global)
    const reduxConfigData = globalState?.configData
    const configData = propConfigData || reduxConfigData
    return (
        <div className="div">
            <Meta title={`My Wish list - ${configData?.business_name}`} />

            <PushNotificationLayout>
                <WishList />
            </PushNotificationLayout>
        </div>
    )
}

export default index
