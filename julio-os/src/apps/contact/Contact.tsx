import ContactSidebar from "./components/ContactSidebar";
import ContactForm from "./components/ContactForm";

import "./Contact.css";

export default function Contact() {
    return (
        <div className="contact-app">
            <div className="contact-layout">
                <ContactSidebar />

                <main className="contact-main">
                    <ContactForm />
                </main>
            </div>
        </div>
    );
}