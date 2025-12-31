import LandingPage from '../components/landingpage'
import React, { useEffect } from 'react'
import PushNotificationLayout from '../components/PushNotificationLayout'
import Meta from '../components/Meta'
import { setGlobalSettings } from '@/redux/slices/global'
import { useDispatch } from 'react-redux'
import { useRouter } from 'next/router'
import { CustomHeader } from '@/api/Headers'
import { checkMaintenanceMode } from '@/utils/customFunctions'

const Home = ({ configData, landingPageData }) => {
    const router = useRouter()
    const dispatch = useDispatch()

    const [data, setData] = React.useState({ configData: null, landingPageData: null })

    useEffect(() => {
        const fetchData = async () => {
            let configData = null
            let landingPageData = null
            const language = localStorage.getItem('languageSetting') || 'en'

            try {
                const configRes = await fetch(
                    `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/config`,
                    {
                        method: 'GET',
                        headers: {
                            'X-software-id': 33571750,
                            'X-server': 'server',
                            'X-localization': language,
                            origin: process.env.NEXT_CLIENT_HOST_URL,
                        },
                    }
                )
                if (configRes.ok) configData = await configRes.json()
            } catch (error) {
                console.error('Error in config data fetch:', error)
            }

            try {
                const landingPageRes = await fetch(
                    `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/landing-page`,
                    {
                        method: 'GET',
                        headers: CustomHeader,
                    }
                )
                if (landingPageRes.ok) landingPageData = await landingPageRes.json()
            } catch (error) {
                console.error('Error in landing page data fetch:', error)
            }

            setData({ configData, landingPageData })
        }
        fetchData()
    }, [])

    const { configData: currentConfigData, landingPageData: currentLandingPageData } = data
    const config = configData || currentConfigData
    const landingPage = landingPageData || currentLandingPageData

    useEffect(() => {
        if (!config || !landingPage) return

        if (
            Object.keys(config).length === 0 &&
            Object.keys(landingPage).length === 0
        ) {
            router.replace('/404')
            return
        }

        if (checkMaintenanceMode(config)) {
            router.replace('/maintenance')
            return
        }

        dispatch(setGlobalSettings(config))
    }, [config, landingPage, router, dispatch])

    return (
        <>
            <Meta
                title={config?.business_name || 'Home'}
                ogImage={
                    config?.base_urls?.react_landing_page_images &&
                        landingPage?.banner_section_full?.banner_section_img_full
                        ? `${config.base_urls.react_landing_page_images}/${landingPage.banner_section_full.banner_section_img_full}`
                        : ''
                }
            />

            <PushNotificationLayout>
                {config && landingPage && (
                    <LandingPage
                        global={config}
                        landingPageData={landingPage}
                    />
                )}
            </PushNotificationLayout>
        </>
    )
}

export default Home


