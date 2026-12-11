import {Link} from 'react-router-dom';
import './Navbar.css';


function Navbar(){
    return(
        <nav className='navbar'>
            <Link to="/" className="Logo">
            MATCHA CLUB
            </Link>

            <div className='nav-links'>
                <Link to="/">Home</Link>
                <Link to="/shop">Shop</Link>
                <Link to="/admin">Admin Portal</Link>
            </div>
        </nav>
    );
}
export default Navbar;