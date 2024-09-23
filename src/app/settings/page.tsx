export default function Settings() {
    return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center space-y-12 bg-black text-white p-16">
            {/* Foto de Perfil e Nome */}
            <div className="flex items-center justify-center space-x-4 mb-10 w-full max-w-2xl "> {/* Aumentando a largura */}
                <img
                    src="/path/to/default-profile.png"
                    alt="Foto de perfil"
                    className="h-40 w-40 bg-gray-600 rounded-md mr-12" // Aumentando o tamanho da imagem
                />
                <h1 className="text-4xl">Nome do Perfil</h1> {/* Aumentando o tamanho do texto */}
            </div>

            {/* Configurações de Idade */}
            <div className="w-full max-w-md text-left">
                <p className="mb-2 text-2xl">Configurações de idade:</p>
                <select className="w-full rounded-md bg-[#343434] p-2 text-white text-lg">
                    <option value="nao-infantil">Perfil não-infantil</option>
                    <option value="infantil">Perfil infantil</option>
                </select>
            </div>

            {/* Forma de Pagamento */}
            <div className="w-full max-w-md text-left">
                <p className="mb-2 text-2xl">Forma de pagamento atual:</p>

                {/* Seção do pagamento */}
                <div className="bg-[#343434] text-white p-4 rounded-md">
                    <div className="w-full">
                        <select className="w-full bg-[#343434] border-none text-lg text-white p-2 rounded-md">
                            <option value="Cartão">Cartão</option>
                            <option value="Boleto">Boleto</option>
                        </select>
                    </div>
                </div>

                <div className="flex items-center justify-between mt-4">
                    <button className="bg-red-600 text-white py-1 px-3 rounded-md">Cancelar</button>
                    <span className="text-sm">Próxima cobrança: 12/03</span>
                    <button className="flex items-center bg-transparent text-white">
                        <span className="mr-2">Alterar</span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m9 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mudar senha */}
            <div className="w-full max-w-md text-left">
                <p className="mb-2 text-2xl">Configurações de senha:</p>
                <button className="w-full rounded-md bg-[#343434] p-2 text-white text-lg text-center">
                    Mudar minha senha
                </button>
            </div>

            {/* Mudar Perfis */}
            <div className="w-full max-w-md text-left">
                <p className="mb-2 text-2xl">Mudar perfis:</p>
                <div className="space-y-4">
                    {['Perfil 1', 'Perfil 2', 'Perfil 3', 'Perfil 4'].map((perfil, index) => (
                        <div key={index} className="flex items-center justify-between bg-[#343434] rounded-md p-2">
                            <span className="text-lg text-white">{perfil}</span>
                            <select className="ml-2 rounded-md bg-[#343434] p-2 text-white text-lg">
                                <option value="infantil">Infantil</option>
                                <option value="nao-infantil">Não-infantil</option>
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
                    ))}
                    <div className="flex justify-end">
                        <button className="rounded-md bg-gray-600 px-4 py-2 text-white">
                            Criar novo
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
