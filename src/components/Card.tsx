import type { HTMLAttributes, ReactNode } from 'react';
import './Card.css';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    children?: ReactNode;
}

export const Card = (props: CardProps) => {
    return (
        <div className="card-component" {...props} >
            {props.children}
        </div>
    );
}