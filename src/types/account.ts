import { Profile } from '@/types/profile'

// this type exists for settings page
type Account = {
    hasConfirmedPayment: string
    profile: Profile
    profiles: Profile[]
}

export type { Account }
