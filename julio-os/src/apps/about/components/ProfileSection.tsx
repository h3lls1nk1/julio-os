import { profile } from "../../../data/profile";

export default function ProfileSection() {
    return (
        <div>
            <h1>{profile.fullName}</h1>
            <p>{profile.role}</p>
            <p>{profile.description}</p>
        </div>
    );
}