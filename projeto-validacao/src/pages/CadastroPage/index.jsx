import './style.css'
import * as yup from 'yup'

//Validação de formulário
const esquemaDeCadastro = yup.object().shape({
    nome: yup
    .string()
    .required('O nome é obrigatório'),
    email: yup
    .string()
    .email('Digite um e-mail válido')
    .required('O e-mail é obrigatório'),
    senha: yup
    .string()
    .min(6, 'A senha deve ter no mínimo 6 caracteres')
    .required('A senha é obrigatória'),
    confirmarSenha: yup
    .string()
    .oneOf([yup.ref('senha'), null], 'As senhas devem ser iguais')
    .required('A confirmação de senha é obrigatória'),
});

export default function CadastroPage() {

    //Configuração do formulário com react-hook-form e yup
    const {
        register: registrarCampo,
        handleSubmit: lidarComEnvioDoFormulario,
        formState: { errors: errosDeValidacao, isSubmitting: estaEnviandoFormulario},
        setError: definirErroNoCampo,
        reset: reiniciarFormulario
    } = useForm({
        resolver: yupResolver(esquemaDeCadastro),
        defaultValues: {
            nome: '',
            email: '',
            senha: '',
            confirmarSenha: ''
        }
    })

    async function enviarFormulario(dadosDoFormulario) {
        const dadosParaApi = {
            nome: dadosDoFormulario.nome,
            email: dadosDoFormulario.email,
            senha: dadosDoFormulario.senha
        }

        try {
            const resposta = await api.post('/usuarios', dadosParaApi)
            toast.succes('Usuário cadastrado com sucesso!')
            reiniciarFormulario()
        } catch (erro) {
            const codigoDeStatus = erro.response?.status
            const mensagemDoServidor = erro.response?.data?.mensagem ||
            'Ocorreu um erro ao cadastrar o usuário.'
            if (codigoDeStatus === 400) {
                definirErroNoCampo('email', {
                    type: 'server',
                    message: mensagemDoServidor
                })
            }

            toast.error(mensagemDoServidor)
            console.error('Erro ao cadastrar usuário:', erro)
    }
}
return (
    <div className='cadastro-container'>
        <h1>Cadastro de Usuário</h1>
        <form noValidate onSubmit={lidarComEnvioDoFormulario(enviarFormulario)}>
            {/* Campo de Nome */}
            <div className='form-group'>
                <label htmlFor='nome'>Nome:</label>
                <input
                    id='nome'
                    type='text'
                    placeholder='Ex: Bruno Machado'
                    {...registrarCampo('nome')}
                />
                {errosDeValidacao.nome &&
                (<p className="error-message"> {errosDeValidacao.nome.message}</p>)}
            </div>
        </form>
    </div>
)
}