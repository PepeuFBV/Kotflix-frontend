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
import { Button } from '@/components/ui/button'

interface AgeFormProps {
    age: string | undefined
}
const AgeForm: React.FC<AgeFormProps> = ({ age }) => {
    const schema = z.object({
        age: z.string({
            required_error: 'Por favor escolha uma categoria de idade',
        }),
    })

    const initialAge = age === 'True' ? 'Não Infantil' : 'Infantil' // if false then não infantil else infantil

    const form = useForm<z.infer<typeof schema>>({
        resolver: zodResolver(schema),
        defaultValues: {
            age: initialAge || '',
        },
    })

    function onSubmit(data: z.infer<typeof schema>) {
        console.log(data)
    }

    return (
        <Form {...form}>
            <form
                className="flex w-full flex-col space-y-2 px-5 text-left"
                onSubmit={form.handleSubmit(onSubmit)}
                id="age-form"
            >
                <h2 className="text-lg">Configurações de idade:</h2>
                <FormField
                    control={form.control}
                    name="age"
                    render={({ field }) => (
                        <FormItem className="flex w-full flex-col items-center">
                            <FormControl className="flex w-full justify-center">
                                <Select
                                    value={field.value}
                                    onValueChange={field.onChange} // Bind the onChange event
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
                            <FormMessage className="ml-2" />
                        </FormItem>
                    )}
                />
                <div className="flex w-full justify-end">
                    <Button
                        type="submit"
                        size="sm"
                        variant="secondary"
                        className="w-[20%]"
                    >
                        Alterar idade
                    </Button>
                </div>
            </form>
        </Form>
    )
}

export default AgeForm
