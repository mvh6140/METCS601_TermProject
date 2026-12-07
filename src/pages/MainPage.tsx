import { Card } from "../components/Card";

// Home page. Displays a welcome message and some suggestions
export const MainPage = () => {
    return (
        <div style={{"display":"flex","flexDirection":"column","gap":"32px","alignItems":"center","justifyContent":"center","height":"100%"}}>
            <Card>
                <h1 style={{"margin":"0"}}>Welcome to my CS601 Term Project Website!</h1>
            </Card>
            <Card>
                <p>Feel free to look around at all the different pages using the top navbar or the anchors in the footer.</p>
                <p>Every element on this website was made by me, from hand!</p>
                <p style={{"fontSize":"small"}}>ps I would suggest taking a look at the Photos page first :)</p>
            </Card>
        </div>
    );
}