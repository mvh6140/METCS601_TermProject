import resume from '../assets/pdfs/resume.pdf';

// displays the resume using an iframe
export const ResumePage = () => {
    return (
        <iframe 
            className="pdf-viewer"
            src={resume}
        />
    );
}