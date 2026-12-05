import resume from '../assets/pdfs/resume.pdf';

export const ResumePage = () => {
    return (
        <iframe 
            className="pdf-viewer"
            src={resume}
        />
    );
}