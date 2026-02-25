
import './styles/Video.css'

function Video() {
    return (
        <div >
            <div className="videoContainer">
                <video src="/company-hd-Video-1.mp4" autoPlay muted loop className='baapVideo'></video>

                <h2 className="videoText">
                    AI-Powered Digital Infrastructure
                </h2>
            </div>

        </div>
    );
}

export default Video;
