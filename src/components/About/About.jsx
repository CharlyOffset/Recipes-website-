
import './About.CSS'
import about_img from '../../assets/about.png'
import play_icon from '../../assets/play-icon.png'



const About = ({setPlayState}) => {
    
  return (
    <div className='about'>
        <div className='about-left'>
            <img src={about_img} alt="" className='about-img'/>
             <img src={play_icon} alt="" className='play_icon' onClick={()=>{
                setPlayState(true)
             }}/>
        </div>
        <div className="about-right">
            <h3>ABOUT UNIVERSITY</h3>
            <h2>Nurturing Tomorrow's Leader Today</h2>
            <p>These stories suggest that some values and metrics 
                are better than others.Some lead to good problems 
                that are easily and regularly solved. Others lead
                to bad problems that are not easily and regularly solved.
                </p>
            <p>These stories suggest that some values and metrics 
                are better than others.Some lead to good problems 
                that are easily and regularly solved. Others lead
                to bad problems that are not easily and regularly solved.
                </p>
            <p>These stories suggest that some values and metrics 
                are better than others.Some lead to good problems 
                that are easily and regularly solved. Others lead
                to bad problems that are not easily and regularly solved.
                </p>
        </div>
    </div>
  )
}

export default About
