import bunny2 from '../assets/photos/bunny2.jpeg';
import bunny3 from '../assets/photos/bunny3.jpeg';
import bunny4 from '../assets/photos/bunny4.jpeg';
import nessa1 from '../assets/photos/nessa1.jpeg';
import nessa2 from '../assets/photos/nessa2.jpeg';
import nessa3 from '../assets/photos/nessa3.jpeg';
import nessa4 from '../assets/photos/nessa4.jpeg';
import cats1 from '../assets/photos/cats1.jpeg';
import cats2 from '../assets/photos/cats2.jpeg';
import cats3 from '../assets/photos/cats3.jpeg';
import { Photo } from "../components/Photo";

// displays the photos from the assets directory
export const PhotosPage = () => {
    return (
        <div className="photo-page">
            <Photo src={bunny2} />
            <Photo src={nessa1} />
            <Photo src={bunny3} />
            <Photo src={nessa2} />
            <Photo src={nessa3} />
            <Photo src={cats1} />
            <Photo src={cats2} />
            <Photo src={nessa4} />
            <Photo src={bunny4} />
            <Photo src={cats3} />
        </div>
    );
}