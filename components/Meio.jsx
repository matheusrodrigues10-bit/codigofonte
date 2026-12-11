import {vr, caixonas, cartela, pilula, pilulas, mascaras, icoinfo} from '../assets';

const Meio = () => {
  return <div id='Meio'>
    <div id='divisor2'><div id='traco'></div></div>
    <div id='Titulo'><h1><strong>Produtos</strong></h1></div>
    <div id='Layer_0'>
      <img src={vr} alt="Produto: Vr Controle onírio-químico || Preço R$: 99,99" />
      <div id='preco'></div>
      <h2 id='pr1'>R$99,</h2>
      <h2 id='pr2'>99</h2>

    </div>
    <div id='Layer_1'>
      <div id='L11'>
        <img src={caixonas} 
        alt="Produto: Remedio de sonhos doces e calmos 30 comprimidos || Preço R$: 99,99" />

        <div id='preco_2'></div>
        <h2 id='pr1_2'>R$99,</h2>
        <h2 id='pr2_2'>99</h2>

      </div>
      <div id='L12'>
        <div id='L12_1'>
          <img src={cartela} alt="Produto: 3 Cartelas de comprimidos doce sonhos VX || Preço R$: 50,00" />
          <div id='info'>
            <img src={icoinfo} alt="Icone de Informações. Usado para mostrar mais informações sobre o produto" />
          </div>
        </div>
        <div id='L12_2'>
          <img src={pilula} alt="Produto: comprimidos doce sonhos VX Unidade || Preço R$: 3,00" />
          <div id='info'>
            <img src={icoinfo} alt="Icone de Informações. Usado para mostrar mais informações sobre o produto" />
          </div>
        </div>
        <div id='L12_3'>
          <img src={pilulas} alt="Produto: comprimidos doce sonhos VX Dezena || Preço R$: 28,99" />
          <div id='info'>
            <img src={icoinfo} alt="Icone de Informações. Usado para mostrar mais informações sobre o produto" />
          </div>
        </div>
      </div>
      <div id='L13'>
        <p id='tipe_1'><strong>Com nossos</strong></p>
        <p id='tipe_2'><strong>ZZZetaPills™</strong></p>
        <p id='tipe_3'><strong>feitos sob medida para seu desejo, desfrute de  sonhos escolhidos por você, para</strong></p>
        <p id='tipe_4'><strong>você</strong></p>





      </div>
    </div>
    <div id='Layer_2'>
      <img src={mascaras} alt="Produto: Tapa-olho Dos sonhos III || Preço R$: 99,99" />

      <div id='preco_3'></div>

      <h2 id='pr1_3'>R$</h2>
      <h2 id='pr2_3'>99,</h2>
      <h2 id='pr3_3'>99</h2>
    </div>
  </div>
}
export default Meio