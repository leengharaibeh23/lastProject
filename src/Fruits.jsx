import React from 'react'

const Fruits = (props) => {
    props.f.sort((a, b) => b.calories - a.calories)
    const listF = props.f.filter((x) => x.name.includes('a'))
    const newList = listF.map((f) =>
        <div className='card'>
            <p>{f.name}</p>
            <p>{f.calories}</p>
        </div>
    )

    return (
        <div className='cards'>
            {newList}
        </div>


    )
}

export default Fruits
