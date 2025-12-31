import React, { useEffect } from 'react'
import RestaurantDetails from '../../components/restaurant-details/RestaurantDetails'
import Meta from '../../components/Meta'
import MainApi from '../../api/MainApi'
import { useDispatch } from 'react-redux'
import { useRouter } from 'next/router'
import { setGlobalSettings } from '@/redux/slices/global'

const index = ({ restaurantData, configData }) => {
    const router = useRouter()
    const dispatch = useDispatch()

    const { restaurant_zone_id } = router.query
    let zoneId = undefined
    if (typeof window !== 'undefined') {
        zoneId = localStorage.getItem('zoneid')
    }
    const [data, setData] = React.useState({
        restaurantData: restaurantData || null,
        configData: configData || null,
    })

    const { id } = router.query

    useEffect(() => {
        const fetchData = async () => {
            if (!id) return
            const language = localStorage.getItem('languageSetting') || 'en'
            let rData = null
            let cData = null

            try {
                const res = await MainApi.get(
                    `/api/v1/restaurants/details/${id}`
                )
                rData = res.data
            } catch (e) {
                console.error(e)
            }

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
            } catch (e) {
                console.error(e)
            }

            setData({ restaurantData: rData, configData: cData })
        }
        fetchData()
    }, [id])

    const currentRestaurantData = data.restaurantData
    const currentConfigData = data.configData

    useEffect(() => {
        if (currentConfigData) {
            dispatch(setGlobalSettings(currentConfigData))
        }
    }, [currentConfigData])

    useEffect(() => {
        if (currentConfigData) {
            if (currentConfigData.maintenance_mode) {
                router.push('/maintenance')
            }
        }
    }, [currentConfigData, router])

    useEffect(() => {
        if (!zoneId && restaurant_zone_id) {
            localStorage.setItem(
                'zoneid',
                JSON.stringify([Number(restaurant_zone_id)])
            )
        }
    }, [restaurant_zone_id, zoneId])

    return (
        <>
            {currentRestaurantData && currentConfigData && (
                <>
                    <Meta
                        title={`${currentRestaurantData?.meta_title ??
                            currentRestaurantData.name
                            } - ${currentConfigData?.business_name}`}
                        ogImage={`${currentConfigData?.base_urls?.restaurant_image_url}/${currentRestaurantData?.meta_image}`}
                        description={currentRestaurantData?.meta_description}
                    />
                    <RestaurantDetails
                        restaurantData={currentRestaurantData}
                    />
                </>
            )}
        </>
    )
}

export default index
