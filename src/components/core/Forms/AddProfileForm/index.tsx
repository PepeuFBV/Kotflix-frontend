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
import { getSessionStorage } from '@/services/session-storage/session-data'
import { Profile } from '@/types/profile'
import createNewProfile from '@/services/push/create-new-profile'

const AddProfileForm = ({}) => {
    const router = useRouter()

    function closeModal() {
        // todo: fix this shit
        router.push('/perfis')
    }

    const token = getSessionStorage('token')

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
        const newProfile: Profile = {
            name: values.name,
            age: ageB,
            image: '', // todo: add default image
        }
        await createNewProfile(token as string, newProfile)
        closeModal() // also fix this shittier shit
        window.location.reload() // mockup, todo: remove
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
