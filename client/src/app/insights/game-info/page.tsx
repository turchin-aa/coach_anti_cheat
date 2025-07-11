import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'

import { authOptions } from '../../api/auth/[...nextauth]/options'
import Home from './Home'

export default async function Page() {
    const session = await getServerSession(authOptions)
    if (!session) redirect('/auth/signin')
    return <Home />
}
