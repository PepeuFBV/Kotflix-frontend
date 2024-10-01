'use client'

import { Button } from '@/components/ui/button'
import {
    getSessionStorage,
    setSessionStorage,
} from '@/services/session-storage/session-data'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { toast } from '@/components/ui/use-toast'
import { useRouter } from 'next/navigation'
import fetchProfiles from '@/services/fetch/fetch-profiles'
import { Profile } from '@/types/profile'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog'
import AddProfileForm from '@/components/core/Forms/AddProfileForm'

export default function UsersPage() {
    const router = useRouter()

    const [editMode, setEditMode] = useState(false)
    const [profiles, setProfiles] = useState<Profile[]>([])

    const token = getSessionStorage('token')

    useEffect(() => {
        // garantes that the token is present
        if (!token || token === '') {
            toast({
                variant: 'destructive',
                title: 'Erro',
                description: 'Ocorreu um erro',
            })
            setTimeout(() => {
                router.push('/login')
            }, 1000)
        }
    }, [token])

    useEffect(() => {
        const fetchAndSetProfiles = async () => {
            try {
                const response = await fetchProfiles(token as string)
                if (response && Array.isArray(response.profiles)) {
                    // response returned array of profiles
                    setProfiles(response.profiles)
                } else {
                    throw new Error('Invalid response format')
                }
            } catch (error) {
                console.log(error)
                toast({
                    variant: 'destructive',
                    title: 'Erro',
                    description: 'Ocorreu um erro ao buscar perfis',
                })
                setTimeout(() => {
                    router.push('/entrar')
                }, 1000)
            }
        }

        fetchAndSetProfiles()
    }, [token])

    function onProfileClick(profile: Profile) {
        if (!profile.id || profile.id === undefined) {
            toast({
                variant: 'destructive',
                title: 'Erro',
                description: 'Ocorreu um erro ao selecionar perfil',
            })
            setTimeout(() => {
                router.push('/entrar')
            }, 1000)
        } else {
            setSessionStorage('profile-id', profile.id.toString())
            toast({
                description: `Perfil ${profile.name} selecionado`,
            })
            setTimeout(() => {
                router.push('/dashboard')
            }, 1000)
        }
    }

    const defaultAnimationDelay = 0.5 // starting delay for the first element

    return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center">
            <div className="flex h-full w-full flex-wrap items-center justify-around px-24 pb-16 pt-32">
                {profiles.map((profile: Profile, index: number) => (
                    <motion.div
                        className="mx-4 flex cursor-pointer flex-col items-center justify-center space-y-2 py-4"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.5 }}
                        onClick={() => onProfileClick(profile)}
                    >
                        {profile.image ? (
                            <motion.div
                                className="h-full w-full"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{
                                    duration: 0.4,
                                }}
                            >
                                <Image
                                    src={profile.image}
                                    alt={profile.name}
                                    width={165}
                                    height={165}
                                    quality={100}
                                    loading="lazy"
                                    style={{ borderRadius: '50%' }}
                                />
                            </motion.div>
                        ) : (
                            <motion.div
                                className="h-full w-full"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{
                                    duration: 0.4,
                                }}
                            >
                                <Image
                                    src={'/default-user.png'}
                                    alt={profile.name}
                                    width={165}
                                    height={165}
                                    quality={100}
                                    loading="lazy"
                                    style={{ borderRadius: '12%' }}
                                />
                            </motion.div>
                        )}
                        <motion.h1
                            className="text-2xl font-bold"
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.5,
                                delay: defaultAnimationDelay + index * 0.1,
                            }}
                        >
                            {profile.name}
                        </motion.h1>
                    </motion.div>
                ))}
                {(editMode || profiles.length == 0) && (
                    <Dialog>
                        <DialogTrigger>
                            <Button
                                variant="outline"
                                size="lg"
                                className="flex items-center justify-center"
                            >
                                Adicionar perfil
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="space-y-3">
                            <DialogHeader>
                                <DialogTitle>Adicionar perfil</DialogTitle>
                            </DialogHeader>
                            <DialogDescription>
                                <AddProfileForm />
                            </DialogDescription>
                        </DialogContent>
                    </Dialog>
                )}
            </div>
            <div className="p-3 pb-6 md:absolute md:bottom-0 md:right-0 md:pb-3 md:pr-12">
                <Button
                    variant="ghost"
                    className="flex items-center justify-center pl-0 pr-2 text-lg font-bold"
                    onClick={() => setEditMode(!editMode)}
                >
                    <Image
                        src={'/settings-icon.png'}
                        alt="Editar perfis"
                        width={50}
                        height={50}
                    />
                    Editar perfis
                </Button>
            </div>
        </div>
    )
}
