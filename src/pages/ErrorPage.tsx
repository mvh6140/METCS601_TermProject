// this page is shown if the user goes to an unknown route
export const ErrorPage = () => {
    return (
        <>
            <h1 style={{'color': 'red'}}>404 Not Found</h1>
            <a href="/">Go back to home page by clicking this</a>
        </>
    );
}