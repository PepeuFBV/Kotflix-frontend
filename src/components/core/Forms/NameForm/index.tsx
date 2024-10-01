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
import { Button } from '@/components/ui/button'

interface NameFormProps {
    currentName: string | undefined
}
const NameForm: React.FC<NameFormProps> = ({ currentName }) => {
    const schema = z.object({
        name: z.string().nonempty('Nome é obrigatório'),
    })

    const form = useForm<z.infer<typeof schema>>({
        resolver: zodResolver(schema),
        defaultValues: {
            name: currentName,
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
                        <FormItem className="flex w-full flex-col items-center">
                            <FormControl className="flex w-full justify-center">
                                <Input
                                    {...field}
                                    id="name"
                                    className="w-full"
                                    defaultValue={currentName}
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

export default NameForm
