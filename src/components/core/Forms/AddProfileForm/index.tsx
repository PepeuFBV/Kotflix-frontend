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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import axiosInstance from '@/services/axios/axios-instance'
import { toast } from '@/components/ui/use-toast'
import { Profile } from '@/types/profile'

interface AddProfileFormProps {
    setNewProfiles: (profiles: Profile[]) => void // useState function
}
const AddProfileForm: React.FC<AddProfileFormProps> = ({ setNewProfiles }) => {
    const router = useRouter()

    const schema = z.object({
        name: z
            .string({
                required_error: 'Por favor insira um nome',
            })
            .nonempty('Por favor insira um nome'),
        age: z
            .string({
                required_error: 'Por favor escolha uma categoria de idade',
            })
            .nonempty('Por favor escolha uma categoria de idade'),
    })

    const form = useForm<z.infer<typeof schema>>({
        resolver: zodResolver(schema),
        defaultValues: {
            name: '',
            age: '',
        },
    })

    async function onSubmit(values: z.infer<typeof schema>) {
        let ageB = 'false'
        if (values.age === 'Infantil') {
            ageB = 'true'
        }
        const name = values.name
        const image = ''
        axiosInstance
            .post('profiles/create', {
                name,
                image,
                ageB,
            })
            .then(() => {
                toast({
                    title: 'Sucesso',
                    description: 'Perfil criado com sucesso',
                })
                // reload profiles
                axiosInstance
                    .get('user/get_all_profiles', {})
                    .then((response) => {
                        setNewProfiles(response.data)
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
                }
                router.push('/entrar')
            })
    }

    return (
        <div>
            <Form {...form}>
                <form
                    className="flex w-full flex-col space-y-4 text-left"
                    onSubmit={form.handleSubmit(onSubmit)}
                    id="add-profile-form"
                >
                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                            <FormItem>
                                <FormControl>
                                    <Input {...field} placeholder="Nome" />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="age"
                        render={({ field }) => (
                            <FormItem>
                                <FormControl>
                                    <Select
                                        value={field.value}
                                        onValueChange={field.onChange}
                                    >
                                        <SelectTrigger>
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
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <div className="flex items-center justify-end">
                        <Button variant="default" type="submit">
                            Criar Perfil
                        </Button>
                    </div>
                </form>
            </Form>
        </div>
    )
}

export default AddProfileForm
