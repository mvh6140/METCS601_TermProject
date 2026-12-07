import { Card } from "../components/Card";

// Lists information about the project
export const AboutPage = () => {
    return (
        <Card className="card-component about-card">
            <h1><u>About</u></h1>
            <h2>Goal</h2>
            <p>The goal of this website is to show off all the techniques I was able to develop over the course of the past 6 weeks.</p>
            <h2>Layout</h2>
            <p>This website features a simple header, body, footer layout. The header contains buttons to navigate to different pages. The footer also contains smaller links to the about page and contact page.</p>
            <h2>Pages</h2>
            <p>The website consists of the following pages:</p>
            <ul>
                <li><b>Home: </b>The home page contains a simple welcome message and a recommendation of where to go</li>
                <li><b>Resume: </b>This page shows an iframe of a pdf of my resume <i>(the resume has been edited to remove sensitive information)</i></li>
                <li><b>Interests: </b>This page contains a list of things I find interesting. I decided to use HTML Drag and Drop to create an interactive way for users to share their opinions as well. If there was a database attached, I'd like to save their answers.</li>
                <li><b>Photos: </b>This page shows off some silly and cute pictures I've taken of my cats. Their names are Bunny and Nessa.</li>
                <li><b>About: </b>The current page! This page describes what this project is about</li>
                <li><b>Contact: </b>A feedback form for users to submit their thoughts! <i>(doesn't connect to a database unfortunately)</i></li>
            </ul>
        </Card>
    );
}