import React from 'react'

const Card = ({ card, handleSelected, rotated,disabled }) => {

    const handleClick = ()=>{
        if(!disabled){
            handleSelected(card);

        }
    }

    return (
        <div className='bg-[#1C6EA4] w-[150px] card'>
            
            <img className={`front ${rotated ? "rotated" : ""}`}
             src= {card.path}  />,
            <img className='back'
             onClick={handleClick} 
             src="/img/kapak.png" />
        </div>
    )
}

export default Card