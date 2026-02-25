
import './styles/Middle.css'

function Middle() {
    return (
        <>
            
            <div className='mdiv'>
                <p className="name1">Enterprise Platforms</p>
            </div>
             <div>
            <h1 className='bigname'>Our Digital Infrastructure Stack</h1>

             </div>

             <Ok src="/pic1.png"/>
        </>
    )
}

function Ok({src}){
return(
    <>

<div className='me'>
    <div className='h1'>
        <h2 className='H'>Baap Platfrom</h2>
        <p className='p'>Baap Platform is a unified enterprise infrastructure designed to centralize operations,<br/> automate workflows, and deliver real-time organizational intelligence. It integrates ERP,<br/>  HRMS, project management, inventory, finance, and analytics into a scalable architecture<br/>  that eliminates system silos. Built for growing institutions and enterprises, it enables<br/>  operational transparency, performance visibility, and long-term digital transformation under<br/>  a single secure framework.</p>
    </div>
    <div >
        <img className='h2' src={src} width={500} ></img>
    </div>
</div>

<Ok2/>
    </>
)
}


function Ok2(){
return(
  <>
    <div className='me'>
          <div >
        <img className='h3' src='pic2.png' height={280} width={500} ></img>
    </div>
    <div className='ck'>
        <h2 className='H'>ERP Web + School Book App</h2>
        <p className='p'>ERP Web + School Book App is a comprehensive academic and administrative infrastructure <br/> built for modern educational institutions. It unifies admissions, finance, transport,<br/> examination systems, reporting, and communication into a centralized digital ecosystem. By<br/> automating institutional workflows and enabling real-time visibility, it reduces manual <br/>dependency, improves operational control, and strengthens decision-making across<br/> academic environments</p>
    </div>
  
</div>

/////


<div className='me1'>
    <div className='h1'>
        <h2 className='H'>HRMS + Office Book App</h2>
        <p className='p'>HRMS + Office Book App is an enterprise workforce management system designed to <br/>streamline employee lifecycle operations, attendance, payroll, compliance, and internal <br/>coordination. Built on scalable digital architecture, it enhances workforce transparency, <br/>reduces administrative overhead, and enables data-driven human resource decisions for <br/>organizations of all sizes.</p>
    </div>
    <div >
        <img className='h2' src='pic3.png' height={280}width={530} ></img>
    </div>
</div>


{/* /////////// */}

 <div className='me'>
          <div >
        <img className='h3' src='pic2.png' height={280} width={500} ></img>
    </div>
    <div className='ck'>
        <h2 className='H'>ERP Web + School Book App</h2>
        <p className='p'>ERP Web + School Book App is a comprehensive academic and administrative infrastructure <br/> built for modern educational institutions. It unifies admissions, finance, transport,<br/> examination systems, reporting, and communication into a centralized digital ecosystem. By<br/> automating institutional workflows and enabling real-time visibility, it reduces manual <br/>dependency, improves operational control, and strengthens decision-making across<br/> academic environments</p>
    </div>
  
</div>


{/* /// */}

<div className='me1'>
    <div className='h1'>
        <h2 className='H'>Janhit App + Web</h2>
        <p className='p'>Janhit App + Web is a digital governance and citizen engagement platform developed to<br/> streamline public communication, grievance management, and service accessibility. It<br/> creates a structured bridge between institutions and communities through transparent <br/>workflows, centralized reporting, and real-time information systems.</p>
    </div>
    <div >
        <img className='h22' src='pic5.png' height={280}width={530} ></img>
    </div>
</div>

{/* //// */}


<div className='me'>
          <div >
        <img className='h3' src='pic6.png' height={280} width={500} ></img>
    </div>
    <div className='ck'>
        <h2 className='H'>Sangamner AI</h2>
        <p className='p'>Sangamner AI is an intelligent analytics and automation engine designed to support data-<br/>driven operational ecosystems. It leverages AI-based insights, predictive modeling, and <br/>workflow optimization to enhance organizational efficiency. Built to integrate with enterprise <br/>platforms, it transforms raw data into actionable intelligence for scalable growth.</p>
    </div>
  
</div>
  </>




)
}
export default Middle