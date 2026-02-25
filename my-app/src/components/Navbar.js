
import './styles/Navbar.css';

function Navbar() {
    return (
        <>
            <div className="nav2">
                <div className='img'>
                    <img src='bg.webp ' height={70} />
                </div>
                <div className='navname'>
                    <p>Home</p>
                    <p>Company</p>
                    <div className='selecter'><select className='selectter'>
                        <option>service</option>
                        <option>AI system</option>
                    </select></div>
                    <div className='selecter'><select className='selectter'>
                        <option>our product</option>
                        <option> CRM</option>
                    </select></div>
                    {/* <p>Service</p>
                    <p><span className='span'>Our product</span></p> */}
                    <p>Education</p>
                    <p>Blogs</p>
                    <p>Community</p>
                </div>
                <div className=''>
                    <button className='btn1'>contact us</button>
                </div>
            </div>
        </>
    )
}

export default Navbar;