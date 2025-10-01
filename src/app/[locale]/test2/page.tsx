'use client'

import { useRouter } from 'next/navigation'

const Test2Page = () => {
    const {push} = useRouter()
    return (
        <button onClick={() => push('/test')}>Test</button>
    )
}

export default Test2Page
