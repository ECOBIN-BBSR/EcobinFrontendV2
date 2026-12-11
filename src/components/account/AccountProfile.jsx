function AccountProfile({ user }) {
    return (
        <div className="account-profile">
            <h2>{user?.name || "User"}</h2>
            <span>{user?.accountType || "Account"}</span>
        </div>
    );
}

export default AccountProfile;