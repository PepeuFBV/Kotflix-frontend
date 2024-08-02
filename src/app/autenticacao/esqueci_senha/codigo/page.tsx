'use client'

import { useState } from 'react'
import sendCodeEmail from '@/services/auth/send-code-email'
import { toast } from '@/components/ui/use-toast'
import { useRouter } from 'next/navigation'
import { sendEmailCode } from '@/services/auth/send-email-code'
import EmailCodeForm from '@/components/core/Forms/EmailCodeForm'

export default function Codigo() {
    return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center space-y-6">
            <p className="text-center text-4xl">Recuperar Senha</p>
            <EmailCodeForm />
        </div>
    )
}
