import type { ReactNode } from "react";

interface NavbarProps {
    children?: ReactNode;
};

/**
 * The navbar attached to the header
 * 
 * @param props Children elements
 * @returns Navbar element
 */
export const Navbar = (props: NavbarProps) => {
    return (
        <div className="app-navbar">
            {props.children}
        </div>
    );
}