import { slogan } from '../assets';
const Meiocima = () => {
    return <div id='MeioCima'>
        <video autoPlay loop muted playsInline> <source src={slogan} type="video/mp4" alt='slogan da marca, 3 fileiras andam em direções opostas com as seguintes palavras em cada linha:Sonho,Imersão,Volatil? ' /></video>
    </div>
}
export default Meiocima