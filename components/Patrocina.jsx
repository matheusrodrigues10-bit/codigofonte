import { patrocinio } from '../assets';
const Patrocinadores = () => {
  return <div>
    <div id='Titulo'><h1><strong>Patrocinadores</strong></h1></div>
    <div id='Patrocinadores'>
      <video autoPlay loop muted playsInline> <source src={patrocinio} type="video/mp4" alt='Gif que mostra todos os patrocinadores da marca ZipnZleep' /> </video>
    </div>
  </div>
}
export default Patrocinadores