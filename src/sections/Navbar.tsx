import type { ReactNode } from "react";

interface NavbarProps {
    children?: ReactNode;
};

export const Navbar = (props: NavbarProps) => {
    return (
        <div className="app-navbar">
            {props.children}
        </div>
    );
}