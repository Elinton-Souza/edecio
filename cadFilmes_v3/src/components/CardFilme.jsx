import Swal from 'sweetalert2'
import './CardFilme.css'

function CardFilme({ filme, setFilmes }) {

  function avaliarFilme(){
    //alert("Vamos Avaliar...")
    Swal.fire({
      title: `<spam style="font-family: 'Arial'">
              Filme: ${filme.titulo}
              </spam>`,
      html: `
      <input type="text" class="swal2-input" placeholder="Seu nome"
             style="width: 300px">
      <input type="text" class="swal2-input" placeholder="Seu comentário"
             style="width: 300px">
      <input type="text" class="swal2-input" placeholder="Seu nota"
             style="width: 300px">
      `,
      showCloseButton: true,
      showCancelButton: true,
      focusConfirm: false,
      confirmButtonText: `
        <i class="fa fa-thumbs-up"></i> Great!
      `,
      confirmButtonAriaLabel: "Thumbs up, great!",
      cancelButtonText: `
        <i class="fa fa-thumbs-down"></i>
      `,
      cancelButtonAriaLabel: "Thumbs down"
    });
  }

  return (
    <div className='cards'>
      <img src={filme.imagem} alt="Capa do Filme" />
      <div>
        <h3>{filme.titulo}</h3>
        <h4>{filme.genero} - {filme.duracao} min.</h4>
        <h4>Ano de Lançamento: {filme.ano}</h4>
        <p className="p-sinopse">{filme.sinopse}</p>
        <button className='btn-avaliar' onClick={avaliarFilme}>
          Avaliar
        </button>
        {filme.notas.length == 0 &&
        <img src="new.png" alt="Novo" className="new" />

        }
      </div>
    </div>
  )
}

export default CardFilme