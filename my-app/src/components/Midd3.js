

import './styles/Midd3.css'



function Midd3({ logo, heading, para }) {
  return (

    <>
      <div >
      
        <div className='midd22'>
          <div className='lg'>
            <i className={logo}></i>
          </div>

          <div className='lg2'>
            <h2 >{heading}</h2>
            <p>{para}</p>
          </div>
        </div>
      </div>
    </>
  )
}


export default Midd3;