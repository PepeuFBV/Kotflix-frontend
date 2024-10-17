'use client'

import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import NameForm from '@/components/core/Forms/NameForm'
import AgeForm from '@/components/core/Forms/AgeForm'
import PaymentFormS from '@/components/core/Forms/PaymentFormS'
import ProfilesForm from '@/components/core/Forms/ProfilesForm'
import Logo from '@/components/core/Logo'
import { useEffect, useState } from 'react'
import { Profile } from '@/types/profile'
import { toast } from '@/components/ui/use-toast'
import axiosInstance, { setAuthToken } from '@/services/axios/axios-instance'

export default function Settings() {
    const router = useRouter()

    const [profile, setProfile] = useState<Profile>()

    useEffect(() => {
        getAccount()
    }, [])

    function getAccount() {
        axiosInstance
            .get('profiles/logged', {})
            .then((response) => {
                setProfile(response.data)
            })
            .catch((error) => {
                if (error.status === 401) {
                    toast({
                        variant: 'destructive',
                        title: 'Erro',
                        description: 'Sessão expirada',
                    })
                    // router.push('/entrar')
                } else {
                    toast({
                        variant: 'destructive',
                        title: 'Erro',
                        description: 'Erro ao buscar perfil',
                    })
                }
            })
    }

    const [payment, setPayment] = useState<string>()

    function goToChangePassword() {
        router.push('/esqueci_senha')
    }

    function goToDashboard() {
        router.push('/dashboard')
    }

    return (
        <div className="flex h-full w-full items-center justify-center">
            <div
                className="absolute left-0 top-0 flex w-full justify-center sm:justify-start"
                onClick={() => goToDashboard()}
            >
                <Logo className="ml-6 mt-6" />
            </div>
            <div className="my-20 mt-36 flex w-[90%] flex-col items-center justify-center space-y-24 bg-black text-white sm:w-[80%] md:mt-20 md:w-[56%] lg:w-[40%]">
                <div className="flex w-full items-center justify-between space-x-5 px-12 md:space-x-8 lg:px-16 xl:px-20">
                    <Image
                        src="/default-user.png" // todo: fix this
                        alt="Foto de perfil"
                        className="h-20 w-20 rounded-md md:h-32 md:w-32 lg:h-40 lg:w-40" // Increasing image size
                        width={200}
                        height={200}
                        quality={100}
                        loading="lazy"
                    />
                    <NameForm currentName="heelo" />
                </div>
                <div className="flex h-full w-full flex-col space-y-24">
                    <AgeForm age={profile?.age} />
                    <PaymentFormS />
                    <div className="flex w-full flex-col space-y-2 px-5 text-left">
                        <p className="text-lg">Configurações de senha:</p>
                        <div className="flex items-center justify-center">
                            <Button
                                size="lg"
                                onClick={() => goToChangePassword()} // route to change password page
                                variant="default"
                                className="text-base"
                            >
                                Alterar senha
                            </Button>
                        </div>
                    </div>
                    <ProfilesForm />
                </div>
            </div>
        </div>
    )
}
