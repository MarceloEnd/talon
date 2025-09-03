import { Typography } from "@mui/material";
import { ProfilePage } from "../pages/ProfilePage";
import { AudiencePage } from "../pages/AudiencePage";
import { SpeechToTextApp } from "../pages/Landing";

export const MiniRouter: React.FC<{ path: string }> = ({ path }) => {
    switch (path) {
        case '/profile':
            return <ProfilePage/>;
        case '/audience':
            return <AudiencePage/>;

        default:
            return (
                <SpeechToTextApp />
            );
    }
};