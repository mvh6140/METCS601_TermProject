import { useState } from "react";
import { Form } from "../components/Form";
import { FormButton } from "../components/FormButton";
import { InputFormGroup } from "../components/InputFormGroup";
import { FormGroup } from "../components/FormGroup";

// feedback form design
// ideally the component would connect with a database/api to actually save responses
// prints the response to the console
export const ContactPage = () => {

    // state management
    const [firstName, setFirstName] = useState<string>("");
    const [lastName, setLastName] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [feedback, setFeedback] = useState<string>("");
    const [showErrorFirstName, setShowErrorFirstName] = useState<boolean>(false);
    const [showErrorLastName, setShowErrorLastName] = useState<boolean>(false);
    const [showErrorEmail, setShowErrorEmail] = useState<boolean>(false);
    const [emailErrorMessage, setEmailErrorMessage] = useState<"Required" | "Invalid Email">("Required");
    const [successMessage, setSuccessMessage] = useState<string>("");

    // resets error messages
    function resetError(): void {
        setShowErrorEmail(false);
        setShowErrorLastName(false);
        setShowErrorFirstName(false);
        setEmailErrorMessage("Required");
    }

    // validates form inputs
    function validateForm(): boolean {

        let success: boolean = true;

        // if first name is empty
        if (firstName.trim().length == 0) {
            setShowErrorFirstName(true);
            success = false;
        } else {
            // first name is ok
            setShowErrorFirstName(false);
        }


        // if last name is empty
        if (lastName.trim().length == 0) {
            setShowErrorLastName(true);
            success = false;
        } else {
            // last name is ok
            setShowErrorLastName(false);
        }

        
        // validate email regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setShowErrorEmail(true);
            setEmailErrorMessage("Invalid Email");
            success = false;
        }

        // if email is empty
        if (email.trim().length == 0) {
            setShowErrorEmail(true);
            setEmailErrorMessage("Required");
            success = false;
        }

        return success;
    }

    return (
        <div style={{"display":"flex","justifyContent":"center","alignItems":"center","height":"100%"}}>
            <Form 
                id="contact-form"
                title="Contact"
                onSubmit={(e) => {
                    e.preventDefault();
                    if (!validateForm()) {
                        return;
                    }
                    resetError()
                    console.log(`Submitted Feedback: Name: ${firstName} ${lastName}, Email: ${email}, Feedback: ${feedback}`);
                    setFirstName("");
                    setLastName("");
                    setEmail("");
                    setFeedback("");
                    setSuccessMessage("Thank you for submitting feedback!");
                }}
            >
                <InputFormGroup
                    id="first-name"
                    label="First Name"
                    value={firstName}
                    errorMessage="Required"
                    showError={showErrorFirstName}
                    onChange={(e) => setFirstName(e.target.value)}
                />
                <InputFormGroup
                    id="last-name"
                    label="Last Name"
                    value={lastName}
                    errorMessage="Required"
                    showError={showErrorLastName}
                    onChange={(e) => setLastName(e.target.value)}
                />
                <InputFormGroup
                    id="email"
                    label="Email"
                    value={email}
                    errorMessage={emailErrorMessage}
                    showError={showErrorEmail}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <FormGroup>
                    <div style={{"display":"flex","flexDirection":"column","gap":"8px"}}>
                        <label>Feedback</label>
                        <textarea 
                            rows={10} 
                            cols={40}
                            value={feedback}
                            onChange={(e) => setFeedback(e.target.value)}
                        >
                        </textarea>
                    </div>
                </FormGroup>
                <FormButton />
                {successMessage !== "" && (<label>{successMessage}</label>)}
            </Form>
        </div>
    );
}