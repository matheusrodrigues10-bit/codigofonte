import {icocomprar, icocasa, icoprocura, icousuario} from '../assets';

const Hud = ({ pagina, setPagina }) => {
    return <div id='Hud'>

        <button id='icons' onClick={function () { setPagina(1) }}>
            <img
                src={icocasa}
                alt='Icone de casa. Usado para voltar para a aba home do site'
            />
        </button>

        <div id='icons'>
            <img src={icocomprar} alt='Icone de carrinho de compras. Utilizado para entrar no carrinho de compras do usuario' />
        </div>

        <button id='icons' onClick={function() { setPagina(2) }}>
            <img
                src={icoprocura}
                alt='Icone de lupa. Utilizado para procurar produtos especificos'
            />
        </button>

        <div id='divisor'></div>

        <div id='icons'>
            <img src={icousuario} alt='Icone de usuário. usado para' />
        </div>
    </div>
}
export default Hud

