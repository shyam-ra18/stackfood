import React, { useEffect, useState } from 'react'
import { Stack } from '@mui/material'
import { CustomStackFullWidth } from '@/styled-components/CustomStyles.style'
import CuisinesDetailsPage from '../../components/cuisines-page/CuisinesDetailsPage'
import { useRouter } from 'next/router'
import { useGetCuisinesDetails } from '@/hooks/react-query/cuisines/useGetCuisinesDetails'
import { landingPageApi } from '@/components/landingpage/Api'
import Meta from '../../components/Meta'
import CustomContainer from '../../components/container'
import HomeGuard from '../../components/home-guard/HomeGuard'

import { useSelector } from 'react-redux'

const Index = ({ configData: propConfigData, landingPageData: propLandingPageData, pathName: propPathName }) => {
    const globalState = useSelector((state) => state.global)
    const reduxConfigData = globalState?.configData
    const configData = propConfigData || reduxConfigData
    const landingPageData = propLandingPageData || null
    const pathName = propPathName || ''
    const [offset, setOffset] = useState(1)
    const [page_limit, setPageLimit] = useState(10)
    const router = useRouter()
    const { id, name } = router.query
    const { data, refetch, isLoading } = useGetCuisinesDetails({
        id,
        page_limit,
        offset,
    })

    useEffect(() => {
        if (id) {
            refetch()
        }
    }, [id])

    return (
        <>
            <Meta
                title={`${name} on ${configData?.business_name}`}
                ogImage={landingPageData ? `${configData?.base_urls?.react_landing_page_images}/${landingPageData?.banner_section_full?.banner_section_img_full}` : ''}
                pathName={pathName}
            />
            <HomeGuard>
                <CustomContainer>
                    <CustomStackFullWidth>
                        <Stack
                            sx={{
                                marginTop: {
                                    xs: '1.5rem',
                                    sm: '2rem',
                                    md: '5rem',
                                },
                                marginBottom: '1rem',
                            }}
                        >
                            <CuisinesDetailsPage
                                data={data}
                                isLoading={isLoading}
                            />
                        </Stack>
                    </CustomStackFullWidth>
                </CustomContainer>
            </HomeGuard>
        </>
    )
}

export default Index
