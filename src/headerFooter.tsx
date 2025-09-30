import './headerFooter.css'

function Header() {
    return (
        <>
        <h2> This is a Header you can use </h2>
        </>
    );
}

function Footer() {
    return (
        <p> Footer here </p>
    );
}

function HeaderFooter(){
    return (
        <div>
        <Header />
        <Footer />
        </div>
    );
}

export default HeaderFooter;