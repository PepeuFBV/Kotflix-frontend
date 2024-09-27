'use client'

import { useRouter } from 'next/router'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import NameForm from '@/components/core/Forms/NameForm'
import AgeForm from '@/components/core/Forms/AgeForm'
import PaymentFormS from '@/components/core/Forms/PaymentFormS'
import ProfilesForm from '@/components/core/Forms/ProfilesForm'

export default function Settings() {
    return (
        <div className="flex h-full w-full items-center justify-center">
            <div className="my-16 flex w-[90%] flex-col items-center justify-center space-y-12 bg-black text-white lg:w-[37%]">
                <div className="flex w-full max-w-2xl items-center justify-between space-x-4 px-24">
                    <Image
                        src="/default-user.png"
                        alt="Foto de perfil"
                        className="h-32 w-32 rounded-md lg:h-40 lg:w-40" // Increasing image size
                        width={200}
                        height={200}
                        quality={100}
                        loading="lazy"
                    />
                    <NameForm />
                </div>
                <div className="flex h-full w-full flex-col space-y-24">
                    <AgeForm />
                    <PaymentFormS />
                    <div className="flex w-full flex-col space-y-2 px-5 text-left">
                        <p className="text-lg">Configurações de senha:</p>
                        <div className="flex items-center justify-center">
                            <Button
                                size="lg"
                                onClick={() => console.log('Alterar')} // route to change password page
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
