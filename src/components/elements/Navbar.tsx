import { Container } from "../shared/Container";
import logo from "../../assets/logosemnome.png"; 
import { NavItem } from "../shared/Navitem";

const navItems = [
    {href: "#", text: "Home"},
    {href: "#questionario", text: "Questionario"},
    {href: "#vitrine", text: "Vitrine"},
    {href: "#login", text: "Login"},
]


export const Navbar = () => {
    return( 
        <header className="absolute inset-x-0 top-0 z-50 py-6"> 
            <Container>
                <nav className="w-full flex justify-between gap-6 relative">
                    <div className="min-w-max inline-flex relative">
                        <a href="/" className="relative flex items-center gap-3">
                            <img src={logo} alt="Logo" className="w-10 h-10" />
                            <div className="inline-flex text-lg font-semibold text-heading-1">
                                TerraMetric
                            </div>
                        </a>
                    </div>
                    <div className="flex flex-col lg:flex-row w-full lg:justify-between lg:items-center absolute top-full ledt-0 lg:static lg:top-0 bg-body lg:bg-transparent border-x border-x-box-border lg:border-x-0 lg:h-auto">
                        <ul className="border-t border-box-border lg:border-t-0 px-6 lg:px-0 pt-6 lg:pt-0 flex flex-col lg:flex-row gap-x-3 text-lg text-heading-2 w-full lg:justify-center lg:items-center">
                            {navItems.map((item, key) => (
                                <NavItem href={item.href} text={item.text} key={key} />
                            ))}
                                
                        </ul>
                    </div>
                </nav>
            </Container>
        </header>
    );
};