import { useState} from 'react';
import { useEffect } from 'react';
import Card from './components/card';
function App() {

  const defaultcards = [
    {
      path: "/img/ananas.png",
      matched : false,
    },
    {
      path: "/img/cilek.jpg",
      matched : false,
    },    {
      path: "/img/elma.png",
      matched : false,
    },    {
      path: "/img/karpuz.png",
      matched : false,
    },    {
      path: "/img/muz.jpg",
      matched : false,
    },    {
      path: "/img/nar.png",
      matched : false,
    }
  ];

  const [cards, setcards] = useState([]);
  const [selectedOne, setSelectedOne] = useState(null);
  const [selectedTwo, setSelectedTwo] = useState(null);
  const [disabled,setDisabled] = useState(false);

const prepareCards = () => {
  const sortedCards = [...defaultcards, ...defaultcards].sort(
    () => 0.5 - Math.random()
  ).map(card=>({...card,id: Math.random()}));
  setcards(sortedCards);
 resetState();
}


const handleSelected = (card)=>{
  if(disabled) return true;
  selectedOne ? setSelectedTwo(card): setSelectedOne(card);


}

useEffect(() => {
  prepareCards();

}, []);

useEffect(() => {
 if(selectedOne && selectedTwo ){
  setDisabled(true);

  if(selectedOne.path === selectedTwo.path){
    setcards(prev=>{ /* önceki kardları */
      return prev.map(card=>{
        if(card.path === selectedOne.path){  /* seçilen kart ile önceden dönen cardlardan eşleşenleri alıyor */
          return {...card ,matched: true}; /* burada eşleşen cardların matched kısmını true yapıyoruz. */  
        }else{
          return card;
        };
      });
    });
    resetState();
  }else{
    setTimeout(() => {
          resetState();
    }, 1000);
  }
 }

}, [selectedOne,selectedTwo]);


const resetState = () =>{
  setSelectedOne(null);
  setSelectedTwo(null);
  setDisabled(false);
}

  return (
    <>
     <section className='mt-10 flex flex-col items-center justify-center gap-5 text-[#FFFFF0] '>
        <h1  className='text-3xl font-semibold text-center'>Eşini Bulma Oyunu</h1>
        <button className='bg-[#1C6EA4] px-3 py-2 rounded hover:-translate-y-1 transition-all' onClick={()=>prepareCards()} >Oyunu Başlat</button>

      <div className='grid grid-cols-4 gap-2 mt-10'>

        {cards.map((card,ind)=>(
          <Card card = {card} key ={ind} 
          handleSelected={handleSelected}
          disabled={disabled}
          rotated={card ===selectedOne || card === selectedTwo}
          ></Card>
        ))}

      </div>


     </section>



    </>
  )
}

export default App
