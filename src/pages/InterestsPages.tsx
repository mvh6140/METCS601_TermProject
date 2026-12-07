import type { ReactElement } from "react";
import { Card } from "../components/Card";
import { Dropzone } from "../components/Dropzone";

// Shows my interests and provides an interactive page for the user
// ideally, this component would connect with a database where users could save their interests and share their thoughts
export const InterestsPage = () => {

    // list of my interests
    const interests: string[] = [
        "Gaming", 
        "Programming",
        "Rock Climbing",
        "Cooking",
        "Mechanical Keyboards",
        "Music",
        "Playing with Cats",
        "Bartending",
    ];

    // create the cards with each interest from the list above
    function getInterestCards(): ReactElement[] {
        return interests.map(i => <Card 
                draggable 
                className="card-component interest-card" 
                key={i}
                id={i}
                onDragStart={(e) => {
                    e.currentTarget.classList.add('dragging');
                    e.dataTransfer.setData('text/plain', e.currentTarget.id);
                }}
                onDragEnd={(e) => {
                    e.currentTarget.classList.remove('dragging');
                }}
            >
                {i}
            </Card>
        );
    }

    // create the dropzones at the same time to reduce copy/pasted code
    function getDropzones(names: string[]): ReactElement[] {
        return names.map(s => (
            <Dropzone 
                label={s}
                onDragOver={(e) => e.preventDefault()}
                onDragEnter={(e) => e.currentTarget.classList.add('drag-enter')}
                onDragLeave={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                        e.currentTarget.classList.remove('drag-enter');
                    }
                }}
                onDrop={(e) => {
                    e.currentTarget.classList.remove('drag-enter');
                    const elementId = e.dataTransfer.getData('text/plain');
                    const element = document.getElementById(elementId);
                    if (element !== null) {
                        element.removeAttribute('draggable');
                        e.currentTarget.parentElement?.firstChild?.appendChild(element);
                    }
                }}
            />
        ));
    }

    // dropzones
    const dropzones = getDropzones(["Interested", "Not Interested"]);

    return (
        <>
            <p style={{"margin":"32px 0 -8px 0"}}>Do you share similar interests as me?</p>
            <div className="interests">
                <Card className="card-component dropzone-cards">
                    <div style={{"display":"flex","paddingBottom":"8px","flexWrap":"wrap"}}/>
                    {dropzones.at(0)}
                </Card>
                <Card style={{"justifyContent":"space-between"}}>
                    <h2>My Interests</h2>
                    <Card style={{"flexGrow":"1","justifyContent":"flex-start"}}>
                        {getInterestCards()}
                    </Card>
                </Card>
                <Card className="card-component dropzone-cards">
                    <div style={{"display":"flex","paddingBottom":"8px","flexWrap":"wrap"}}/>
                    {dropzones.at(1)}
                </Card>
            </div>
        </>
    );
}