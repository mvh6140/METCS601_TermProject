import './Photo.css';

interface PhotoProps {
    src: string;
}

export const Photo = (props: PhotoProps) => {
    return (
        <div className="photo-div">
            <img className="photo" src={props.src} />
        </div>
    );
}