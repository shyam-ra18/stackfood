import Homes from '../../components/home/Homes'
import Meta from '../../components/Meta'
import HomeGuard from '../../components/home-guard/HomeGuard'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { CustomHeader } from '@/api/Headers'
import { setGlobalSettings } from '@/redux/slices/global'

const HomePage = ({ configData: propConfigData, landingPageData: propLandingPageData, pathName }) => {
    const dispatch = useDispatch()
    const globalState = useSelector((state) => state.global)
    const reduxConfigData = globalState?.configData
    const [data, setData] = React.useState({
        configData: propConfigData || reduxConfigData || null,
        landingPageData: propLandingPageData || null
    })

    useEffect(() => {
        const fetchData = async () => {
            if (data.configData && data.landingPageData) return
            const language = localStorage.getItem('languageSetting') || 'en'
            let cData = data.configData
            let lData = data.landingPageData

            if (!cData) {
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
                    cData = await configRes.json()
                    dispatch(setGlobalSettings(cData))
                } catch (e) {
                    console.error(e)
                }
            }

            if (!lData) {
                try {
                    const landingPageRes = await fetch(
                        `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/landing-page`,
                        {
                            method: 'GET',
                            headers: CustomHeader,
                        }
                    )
                    lData = await landingPageRes.json()
                } catch (e) {
                    console.error(e)
                }
            }
            setData({ configData: cData, landingPageData: lData })
        }
        fetchData()
    }, [])

    const configData = data.configData
    const landingPageData = data.landingPageData

    return (
        <>
            {configData && (
                <>
                    <Meta
                        title={configData?.business_name}
                        ogImage={`${configData?.base_urls?.react_landing_page_images}/${landingPageData?.banner_section_full?.banner_section_img_full}`}
                        pathName={pathName}
                    />
                    <Homes configData={configData} />
                </>
            )}
        </>
    )
}
HomePage.getLayout = (page) => <HomeGuard>{page}</HomeGuard>

export default HomePage
