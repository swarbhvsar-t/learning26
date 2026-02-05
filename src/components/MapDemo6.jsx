import React from 'react'

export const MapDemo6 = () => {

var bank = [
    {id:"1",name:"swar",deposit:"200000000",branch:"thaltej",date:"12/1/26"
    },
     {id:"2",name:"avi",deposit:"100000000",branch:"gota",date:"13/1/26"
    },
     {id:"3",name:"shubh",deposit:"300000",branch:"nikol",date:"14/1/26"
    },
     {id:"4",name:"sahil",deposit:"10000",branch:"ankur",date:"15/1/26"
    },
     {id:"5",name:"prit",deposit:"50000000",branch:"nikol",date:"16/1/26"
    },


]
  return (
    <div style={{textAlign="center"}}>
        <h1>Map Demo 6</h1>
        <table className='table1'>
            <thead>
                <tr>
                    <th>id</th>
                    <th>name</th>
                    <th>deposit</th>
                    <th>branch</th>
                </tr>
            </thead>
        </table>

    </div>
  )
}
