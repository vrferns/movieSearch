import React from 'react'

function Navbar() {
  return (
    <div className='main lg:flex md:flex flex-wrap justify-between items-center px-4 bg-black py-4 shadow-md sticky top-0'>
        <div className='left flex items-center space-x-3 justify-center'>
            <img className='w-10 text-white rounded-full' src="data:image/jpeg;base64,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w8w4Egj2KsLTnGS/jcbFTymNbkHRMDWWGT9m5wHdzAtO59fsiNp/9AYynHRx2XbG1t10xrvLR1lZyOdsfPYt6e62HDWplDq27DmJ47JwVCKlBLG3YbSfHsf3BoaD8lW2p9YS6wzdaXNxGLGwEhtSuS4gEbkA+LnbAb7dN1dnC/T82A0tC281wv23fiLPOd3NJA5Wk+OzQAiJeiIgIiICIiAiIgIiICIiCn+MehJbT36jw8PaSBv8bAxu5cAOkjR4kDoR4jY+CrWPWepmURUjz10VuXlDe0BO39X833XVJCrnWfCfG5yaS7iZG42887vAZvDKfMt8D6j6FBz87cNcW9/Uj3XV+ka1OrpfFw47lFUVWGMjrzbgHf3JO6oDKcNNXY2Qg4s2meElR4eCPbofst5o/NcQNNVhj62n7tuq0/5cNmq8dnv+l3Tp6HdFTnjhWqSaIdNY27eGzEax8eYnYge7S76b+C5/ghlszxQV43SzSuDI42Dcvce4AeatbKaY1/r+1C/PR18XSjO8cTz0jPnyAkk+pIU+0Xw/xGkwJoQ61kCNnW5gOYDxDR3NH38ygj3DrhdFiXQZXUHLNkW7PirjrHXPr+pw+g8PNWgOg2TZEQREQEREBERAREQEREBERAREQF5svUQebL1EQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREH//Z" alt="imag" />
            <h2 className='font-bold text-2xl text-white'>MovieFix</h2>
        </div>
        <div className='right'>
            <ul className='flex space-x-4 text-white justify-center'>
                <li>Home</li>
                <li>About</li>
                <li>Contact</li>
                <li>Services</li>
            </ul>
        </div>
      
    </div>
  )
}

export default Navbar
