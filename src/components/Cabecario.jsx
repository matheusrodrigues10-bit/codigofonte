import {icoengrenagem, icochat, logo} from '../assets';

const Cabeca = () => {
    return <div id='header'>
        <div id='Barra'>
            <div id='logo'>
                <img src={logo} alt='Logo da empresa  ZipnZleep. A logo é uma combinação de 3 unidades da letra Z ligados entre si' />
            </div>
            <div id='engrenagem'>
                <img src={icoengrenagem} alt='Icone de Configurações do site' />
            </div>
            <div id='chat'>
                <img src={icochat} alt='Icone de conversa. Utilizado para se comunicar com o suporte' />
            </div>
        </div>
    </div>
}
export default Cabeca