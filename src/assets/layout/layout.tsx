import Header from "../components/header/header";

export const Layout = ({children} : {children:React.ReactNode}) => {
    return(
        <div>
            <Header/>
            <main>{children}</main>
        </div>
    );
};