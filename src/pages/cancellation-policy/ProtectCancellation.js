import React from 'react';
import { useSelector } from "react-redux";
import { useRouter } from "next/router";

const ProtectCancellation = (props) => {
    const { children } = props
    const router = useRouter()
    const { global } = useSelector((state) => state.globalSettings)
    const [checked, setChecked] = React.useState(false)

    React.useEffect(() => {
        if (
            global &&
            Number.parseInt(global?.cancellation_policy_status) === 0
        ) {
            router.push('/')
        } else {
            setChecked(true)
        }
    }, [global, router])

    if (!checked) {
        return null
    }

    return <div>{children}</div>
}



export default ProtectCancellation;
