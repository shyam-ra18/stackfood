import React, { useEffect } from 'react'
import BasicCampaign from '../../components/campaigns/BasicCampaign'
import Meta from '../../components/Meta'
import { useRouter } from 'next/router'
import { CustomHeader } from '@/api/Headers'
import useGetBasicCampaignsDetails from '../../hooks/react-query/canpaings/useGetBasicCampaignsDetails'
import CustomContainer from '../../components/container'
import HomeGuard from '../../components/home-guard/HomeGuard'

import { useSelector } from 'react-redux'

const Index = ({ configData: propConfigData }) => {
    const globalState = useSelector((state) => state.global)
    const reduxConfigData = globalState?.configData
    const configData = propConfigData || reduxConfigData
    const router = useRouter()
    const id = router.query.id

    const { data, refetch, isLoading, isRefetching } =
        useGetBasicCampaignsDetails({ id })
    useEffect(() => {
        if (id) {
            refetch()
        }
    }, [id])

    return (
        <div>
            <HomeGuard>
                <Meta title={`${data?.title} - ${configData?.business_name}`} />
                <CustomContainer>
                    <BasicCampaign
                        campaignsDetails={data}
                        configData={configData}
                        isLoading={isLoading}
                        isRefetching={isRefetching}
                    />
                </CustomContainer>
            </HomeGuard>
        </div>
    )
}

export default Index
