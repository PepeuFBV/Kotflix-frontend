'use client'

import { useRouter } from 'next/router'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import {
    Form,
    FormField,
    FormItem,
    FormControl,
    FormMessage,
} from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Input } from '@/components/ui/input'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'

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
                    <NameInput />
                </div>
                <AgeInput />
                <div className="w-full max-w-md text-left">
                    <p className="mb-2 text-2xl">Forma de pagamento atual:</p>
                    <div className="rounded-md bg-[#343434] p-4 text-white">
                        <div className="w-full">
                            <select className="w-full rounded-md border-none bg-[#343434] p-2 text-lg text-white">
                                <option value="Cartão">Cartão</option>
                                <option value="Boleto">Boleto</option>
                            </select>
                        </div>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                        <button className="rounded-md bg-red-600 px-3 py-1 text-white">
                            Cancelar
                        </button>
                        <span className="text-sm">Próxima cobrança: 12/03</span>
                        <button className="flex items-center bg-transparent text-white">
                            <span className="mr-2">Alterar</span>
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M12 8v4l3 3m9 0a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                        </button>
                    </div>
                </div>
                <div className="w-full max-w-md text-left">
                    <p className="mb-2 text-2xl">Configurações de senha:</p>
                    <button className="w-full rounded-md bg-[#343434] p-2 text-center text-lg text-white">
                        Mudar minha senha
                    </button>
                </div>
                <div className="w-full max-w-md text-left">
                    <p className="mb-2 text-2xl">Mudar perfis:</p>
                    <div className="space-y-4">
                        {['Perfil 1', 'Perfil 2', 'Perfil 3', 'Perfil 4'].map(
                            (perfil, index) => (
                                <div
                                    key={index}
                                    className="flex items-center justify-between rounded-md bg-[#343434] p-2"
                                >
                                    <span className="text-lg text-white">
                                        {perfil}
                                    </span>
                                    <select className="ml-2 rounded-md bg-[#343434] p-2 text-lg text-white">
                                        <option value="infantil">
                                            Infantil
                                        </option>
                                        <option value="nao-infantil">
                                            Não-infantil
                                        </option>
                                    </select>
                                    <button className="ml-2 p-2 text-white">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="h-5 w-5"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M6 18L18 6M6 6l12 12"
                                            />
                                        </svg>
                                    </button>
                                </div>
                            )
                        )}
                        <div className="flex justify-end">
                            <button className="rounded-md bg-gray-600 px-4 py-2 text-white">
                                Criar novo
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

const NameInput = () => {
    const schema = z.object({
        name: z.string().nonempty('Nome é obrigatório'),
    })

    const form = useForm<z.infer<typeof schema>>({
        resolver: zodResolver(schema),
        defaultValues: {
            name: '',
        },
    })

    function onSubmit(data: z.infer<typeof schema>) {
        console.log(data)
    }

    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="flex w-full flex-col items-center space-y-2"
            >
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem className="flex w-full flex-col items-center pl-5">
                            <FormControl className="flex w-full justify-center">
                                <Input
                                    {...field}
                                    id="name"
                                    className="w-full"
                                />
                            </FormControl>
                            <FormMessage className="ml-2" />
                        </FormItem>
                    )}
                />
                <div className="flex w-full justify-end">
                    <Button size="sm" type="submit">
                        Salvar
                    </Button>
                </div>
            </form>
        </Form>
    )
}

const AgeInput = () => {
    const schema = z.object({
        age: z.string({
            required_error: 'Please select an email to display.',
        }),
    })

    const form = useForm<z.infer<typeof schema>>({
        resolver: zodResolver(schema),
        defaultValues: {
            age: '',
        },
    })

    return (
        <Form {...form}>
            <div className="flex w-full flex-col space-y-2 text-left">
                <h2 className="text-lg">Configurações de idade:</h2>
                <select className="w-full rounded-md bg-[#343434] p-2 text-lg text-white">
                    <option value="nao-infantil">Perfil não-infantil</option>
                    <option value="infantil">Perfil infantil</option>
                </select>
                <Select></Select>
            </div>
        </Form>
    )
}
