
import './styles/Midd2.css'


function Midd2({ bio }) {
    return (
        <>
            <div className='bii'>

                <div>
                    <img className='bio' src={bio} height="400" width={500}/>
                </div>


                <div>
                    <p className='hn1'>Our Strategic Foundation</p>
                    <h1 className='hn'>Built from the Ground Up.<br /> Engineered for Scale.</h1>
                    <p className='hn2'>The Baap Company is a technology company in Maharashtra built in rural<br /> Sangamner on a distributed engineering model that proves world-class software <br />development and digital innovation can emerge from anywhere. Our foundation<br /> combines cost-efficient development, strong technical discipline, and scalable <br />system architecture to deliver enterprise-grade digital infrastructure and modern<br /> business solutions for growing organizations.</p>

                    <div className='mc'>
                        <div>
                            <p> Distributed Engineering</p>
                            <p> Scalable Architecture</p>
                            <p>Cost-Efficient Infrastructure</p>
                        </div>
                        <div>
                            <p>Enterprise-Grade Standards</p>
                            <p>Practically Trained Talent</p>
                            <p>Community-Driven Innovation</p>
                        </div>
                    </div>
                    <p className='xt'>Explore Our Approach</p>
                </div>


            </div>

        </>
    )
}


export default Midd2;