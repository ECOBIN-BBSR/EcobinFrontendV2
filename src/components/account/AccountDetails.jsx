import {
    UserRound,
    Mail,
    Phone,
    MapPin,
    BriefcaseBusiness
} from "lucide-react";

function AccountDetails({ user }) {

    const fields = [
        {
            label: "Full Name",
            value: user?.name,
            Icon: UserRound
        },
        {
            label: "Email",
            value: user?.email,
            Icon: Mail
        },
        {
            label: "Phone",
            value: user?.phone,
            Icon: Phone
        },
        {
            label: "Address",
            value: user?.address,
            Icon: MapPin
        },
        {
            label: "Account Type",
            value: user?.accountType,
            Icon: BriefcaseBusiness
        }
    ];

    return (
        <div className="account-details">

            {fields.map(({ label, value, Icon }) => (
                <div className="account-field" key={label}>

                    <div className="account-field-icon">
                        <Icon size={19} strokeWidth={1.8} />
                    </div>

                    <div className="account-field-copy">
                        <label>{label}</label>
                        <p>{value || "Not available"}</p>
                    </div>

                </div>
            ))}

        </div>
    );
}

export default AccountDetails;
