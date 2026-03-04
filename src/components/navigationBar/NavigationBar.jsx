import { Link } from 'react-router-dom'
import './NavigationBar.css'

function NavigationBar() {
    return <div className="navBar">
        <Link to="/">Home</Link> 
        
        <Link to="/search">Search</Link> 
    </div>
}
export default NavigationBar