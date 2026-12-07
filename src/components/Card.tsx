import type { HTMLAttributes, ReactNode } from 'react';
import './Card.css';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    children?: ReactNode;
}

// custom card component to show elements above the page
export const Card = (props: CardProps) => {
    return (
        <div className="card-component" {...props} >
            {props.children}
        </div>
    );
}