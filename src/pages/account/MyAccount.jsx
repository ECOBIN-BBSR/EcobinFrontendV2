import { useEffect, useState } from "react";

import { getMyProfile } from "../../services/userServices";

import AccountHeader from "../../components/account/AccountHeader";
import AccountProfile from "../../components/account/AccountProfile";
import AccountDetails from "../../components/account/AccountDetails";

import "../../Styles/myAccount.css";

function MyAccount() {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchProfile = async () => {
            try {
                const data = await getMyProfile();
                setUser(data);
            }
            catch (error) {
                console.error("Failed to fetch profile:", error);
                setError("Unable to load your profile.");
            }
            finally {
                setLoading(false);
            }
        };

        fetchProfile();

    }, []);

    if (loading) {
        return (
            <div className="my-account">
                Loading profile...
            </div>
        );
    }

    if (error) {
        return (
            <div className="my-account">
                {error}
            </div>
        );
    }

    return (
        <div className="my-account">

            <main className="account-container">

                <AccountHeader />

                <section className="account-card">

                    <AccountProfile user={user} />

                    <AccountDetails user={user} />

                </section>

            </main>

        </div>
    );
}

export default MyAccount;
