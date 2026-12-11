import {Link} from 'react-router-dom';

function Home(){
    return (
        <main className="home">
            <section className="hero">
                <div className="hero-text">
                    <p className="hero-subtitle">WELCOME TO MATCHA CLUB</p>

                    <h1>
                        A little more matcha,
                        a little more magic.
                    </h1>

                    <p className="hero-description">
                        Disdcover your new favourite matcha.
                        From everyday essentials to beautiful matcha accessories,
                        we've got everything you need.
                    </p>

                    <Link to="/shop" className="shop-button">
                        Explore our collection
                    </Link>
                </div>

                <div className="hero-image">
                    <img
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSY56cVCVPH1mQlXWFVrl20HSW8KeVKWebd4s9wOvz4EA&s=10"
                        alt="Matcha drink"
                    />
                </div>
            </section>
        </main>
    );
}

export default Home;
