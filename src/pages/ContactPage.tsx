import { useState } from "react";
import { Form } from "../components/Form";
import { FormButton } from "../components/FormButton";
import { InputFormGroup } from "../components/InputFormGroup";

export const ContactPage = () => {

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");

    return (
        <Form 
            id="contact-form"
            onSubmit={(e) => {
                e.preventDefault();
            }}
        >
            <InputFormGroup
                id="first-name"
                label="First Name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
            />
            <InputFormGroup
                id="last-name"
                label="Last Name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
            />
            <InputFormGroup
                id="email"
                label="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <FormButton />
        </Form>
    );
}