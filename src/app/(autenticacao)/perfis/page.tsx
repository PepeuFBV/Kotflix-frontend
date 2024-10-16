'use client'

import { Button } from '@/components/ui/button'
import { setSessionStorage } from '@/services/session-storage/session-data'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { toast } from '@/components/ui/use-toast'
import { useRouter } from 'next/navigation'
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
import axiosInstance, { setAuthToken } from '@/services/axios/axios-instance'

export default function UsersPage() {
    const router = useRouter()

    const [editMode, setEditMode] = useState(false)
    const [profiles, setProfiles] = useState<Profile[]>([])
    const [addProfile, setAddProfile] = useState(false)

    useEffect(() => {
        axiosInstance
            .get('user/get_all_profiles', {})
            .then((response) => {
                setProfiles(response.data)
            })
            .catch((error) => {
                if (error.response.status === 401) {
                    toast({
                        variant: 'destructive',
                        title: 'Erro',
                        description: 'Sessão expirada',
                    })
                }
                router.push('/entrar')
            })
    }, [])

    function onProfileClick(profile: Profile) {
        if (!profile.id || profile.id === undefined) {
            toast({
                variant: 'destructive',
                title: 'Erro',
                description: 'Ocorreu um erro ao selecionar perfil',
            })
            setTimeout(() => {
                router.push('/entrar')
            }, 250)
        } else {
            setAuthToken(null)
            const id = profile.id || -1
            axiosInstance
                .put(`profiles/login/${id}`, {})
                .then(() => {
                    toast({
                        description: `Perfil ${profile.name} selecionado`,
                    })
                    setSessionStorage('profile-id', id.toString())
                    setTimeout(() => {
                        router.push('/dashboard')
                    }, 250)
                })
                .catch((error) => {
                    toast({
                        variant: 'destructive',
                        title: 'Erro',
                        description: 'Ocorreu um erro ao selecionar perfil',
                    })
                    setTimeout(() => {
                        router.push('/entrar')
                    }, 250)
                })
        }
    }

    function handleAddProfile() {
        setAddProfile(true)
    }

    function handleDeleteProfile(profileId: number) {
        if (profileId === -1) {
            toast({
                variant: 'destructive',
                title: 'Erro',
                description: 'Ocorreu um erro ao deletar perfil',
            })
            return
        }
        axiosInstance
            .delete(`/profiles/${profileId}`, {})
            .then((response) => {
                toast({
                    description: 'Perfil deletado com sucesso',
                })
                // reload profiles
                axiosInstance
                    .get('user/get_all_profiles', {})
                    .then((response) => {
                        setProfiles(response.data)
                    })
                    .catch((error) => {
                        if (error.response.status === 401) {
                            toast({
                                variant: 'destructive',
                                title: 'Erro',
                                description: 'Sessão expirada',
                            })
                        }
                        router.push('/entrar')
                    })
            })
            .catch((error) => {
                if (error.response.status === 401) {
                    toast({
                        variant: 'destructive',
                        title: 'Erro',
                        description: 'Sessão expirada',
                    })
                } else {
                    toast({
                        variant: 'destructive',
                        title: 'Erro',
                        description: 'Ocorreu um erro ao deletar perfil',
                    })
                }
            })
    }

    const defaultAnimationDelay = 0.5 // starting delay for the first element

    return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center">
            <div className="flex h-full w-full flex-wrap items-center justify-around px-24 pb-16 pt-32">
                {profiles.map((profile: Profile, index: number) => (
                    <div key={profile.id}>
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
                        {editMode && (
                            <motion.div
                                className="flex items-center justify-center"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{
                                    duration: 0.5,
                                    delay: defaultAnimationDelay + index * 0.1,
                                }}
                            >
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="flex items-center justify-center"
                                    onClick={() =>
                                        handleDeleteProfile(profile.id || -1)
                                    }
                                >
                                    Delete Profile
                                </Button>
                            </motion.div>
                        )}
                    </div>
                ))}
                {(editMode || profiles.length == 0) && (
                    <Dialog>
                        <DialogTrigger asChild>
                            <div className="flex items-center justify-center">
                                <Button
                                    variant="outline"
                                    size="lg"
                                    className="flex items-center justify-center"
                                    onClick={() => handleAddProfile()}
                                >
                                    Adicionar perfil
                                </Button>
                            </div>
                        </DialogTrigger>
                        <DialogContent className="space-y-3">
                            <DialogHeader>
                                <DialogTitle>Adicionar perfil</DialogTitle>
                            </DialogHeader>
                            <DialogDescription>
                                <div>
                                    <AddProfileForm
                                        setNewProfiles={setProfiles}
                                    />
                                </div>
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
                        width={40}
                        height={40}
                    />
                    Editar perfis
                </Button>
            </div>
        </div>
    )
}
