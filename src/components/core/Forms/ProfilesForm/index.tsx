import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Form, FormField, FormControl } from '@/components/ui/form'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'

const ProfilesForm = () => {
    return (
        <div className="flex w-full flex-col space-y-2 px-5 text-left">
            <p className="text-lg">Mudar perfis:</p>
            <div className="space-y-7 md:space-y-4">
                {['Perfil 1', 'Perfil 2', 'Perfil 3', 'Perfil 4'].map(
                    (profile, index) => (
                        <ProfileForm index={index} profile={profile} />
                    )
                )}
                <div className="flex justify-end">
                    <Button
                        size="sm"
                        onClick={() => console.log('Adicionar perfil')} // route to add profile page
                        variant="secondary"
                    >
                        Adicionar perfil
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default ProfilesForm

interface ProfileFormProps {
    index: number
    profile: string
}
const ProfileForm: React.FC<ProfileFormProps> = ({ index, profile }) => {
    const schema = z.object({
        age: z.string({
            required_error: 'Por favor escolha uma categoria de idade',
        }),
    })

    const form = useForm<z.infer<typeof schema>>({
        resolver: zodResolver(schema),
        defaultValues: {
            age: '',
        },
    })

    function onSubmit(data: z.infer<typeof schema>) {
        console.log(data)
    }

    return (
        <div
            key={index}
            className="flex flex-col justify-between space-y-2 md:flex-row md:items-center md:space-y-0 md:px-2"
        >
            <div className="flex items-center space-x-2 md:w-1/2">
                <Image
                    src="/default-user.png"
                    alt="Foto de perfil"
                    className="h-12 w-12 rounded-md"
                    width={32}
                    height={32}
                    quality={100}
                    loading="lazy"
                />
                <p>{profile}</p>
            </div>
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    id="age-form"
                    className="flex w-full space-x-2 lg:space-x-4"
                >
                    <FormField
                        control={form.control}
                        name="age"
                        render={({ field }) => (
                            <FormControl className="flex w-full justify-center">
                                <Select
                                    value={field.value}
                                    onValueChange={field.onChange}
                                >
                                    <SelectTrigger className="w-full">
                                        <SelectValue>
                                            {field.value ||
                                                'Selecione a configuração de idade'}
                                        </SelectValue>
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Infantil">
                                            Infantil
                                        </SelectItem>
                                        <SelectItem value="Não Infantil">
                                            Não Infantil
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </FormControl>
                        )}
                    />
                    <div className="flex w-1/2 items-center space-x-2">
                        <Button
                            size="sm"
                            onClick={() => console.log('Salvar')}
                            variant="outline"
                        >
                            Salvar
                        </Button>
                        <Button
                            size="sm"
                            onClick={() => console.log('Excluir')}
                            variant="destructive"
                        >
                            Excluir
                        </Button>
                    </div>
                </form>
            </Form>
        </div>
    )
}
