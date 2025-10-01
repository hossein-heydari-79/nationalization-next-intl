'use client'

import { useTranslations } from 'next-intl'
const TestPage = () => {
    const t = useTranslations('Test')

    return (
        <div>{t('title')}</div>
    )
}

export default TestPage