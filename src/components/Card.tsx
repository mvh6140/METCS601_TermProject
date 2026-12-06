import type { ReactNode } from 'react';
import './Card.css';

interface CardProps {
    children?: ReactNode;
}

export const Card = (props: CardProps) => {
    return (
        <div className="card-component">
            {props.children}
        </div>
    );
}