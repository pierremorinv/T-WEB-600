import Carrousel from '../component/Carrousel'
import Cat from '../component/Cat'
import Body from '../component/Body'
import Footer from '../component/Footer'
import 'bootstrap/dist/css/bootstrap.min.css';


function HomePage() {
    return (
        <>
            <Carrousel />
            <Cat />
            <Body />
            <Footer />
        </>
    )
}

export default HomePage