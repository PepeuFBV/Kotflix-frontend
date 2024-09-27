import Image from 'next/image'
import { Button } from '@/components/ui/button'

const ProfilesForm = () => {
    return (
        <div className="flex w-full flex-col space-y-2 px-5 text-left">
            <p className="text-lg">Mudar perfis:</p>
            <div className="space-y-4">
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
    return (
        <div key={index} className="flex items-center justify-between px-2">
            <div className="flex items-center space-x-2">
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
            <select className="ml-2 rounded-md bg-[#343434] p-2 text-lg text-white">
                <option value="infantil">Infantil</option>
                <option value="nao-infantil">Não-infantil</option>
            </select>
            <div className="flex items-center space-x-2">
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
        </div>
    )
}
