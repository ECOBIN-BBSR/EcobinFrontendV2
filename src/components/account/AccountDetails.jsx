function AccountDetails({ user }) {

    return (
        <div className="account-details">

            <div className="account-field">
                <label>Full Name</label>
                <p>{user?.name || "Not available"}</p>
            </div>

            <div className="account-field">
                <label>Email</label>
                <p>{user?.email || "Not available"}</p>
            </div>

            <div className="account-field">
                <label>Phone</label>
                <p>{user?.phone || "Not available"}</p>
            </div>

            <div className="account-field">
                <label>Address</label>
                <p>{user?.address || "Not available"}</p>
            </div>

            <div className="account-field">
                <label>Account Type</label>
                <p>{user?.accountType || "Not available"}</p>
            </div>

        </div>
    );
}

export default AccountDetails;