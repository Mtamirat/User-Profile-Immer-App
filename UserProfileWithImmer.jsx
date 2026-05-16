import { useImmer } from "use-immer";

function UserProfileWithImmer() {
  const [userProfile, setUserProfile] = useImmer({
    name: "John Doe",
    email: "john@example.com",
    contactDetails: {
      phone: "123-456-7890",
      address: "123 Main St",
    },
    preferences: {
      newsletter: true,
      notifications: false,
    },
  });

  const updateName = (e) => {
    const newName = e.target.value;

    setUserProfile((draft) => {
      draft.name = newName;
    });
  };

  const updateContactDetails = (field, value) => {
    setUserProfile((draft) => {
      draft.contactDetails[field] = value;
    });
  };

  const toggleNewsletterSubscription = () => {
    setUserProfile((draft) => {
      draft.preferences.newsletter =
        !draft.preferences.newsletter;
    });
  };

  return (
    <div>
      <h1>User Profile</h1>

      <div>
        <label>Name:</label>
        <input
          type="text"
          value={userProfile.name}
          onChange={updateName}
        />
      </div>

      <div>
        <label>Phone:</label>
        <input
          type="text"
          value={userProfile.contactDetails.phone}
          onChange={(e) =>
            updateContactDetails("phone", e.target.value)
          }
        />
      </div>

      <div>
        <label>Address:</label>
        <input
          type="text"
          value={userProfile.contactDetails.address}
          onChange={(e) =>
            updateContactDetails("address", e.target.value)
          }
        />
      </div>

      <div>
        <label>
          <input
            type="checkbox"
            checked={userProfile.preferences.newsletter}
            onChange={toggleNewsletterSubscription}
          />
          Subscribe to Newsletter
        </label>
      </div>

      <h2>Current Profile State</h2>

      <pre>
        {JSON.stringify(userProfile, null, 2)}
      </pre>
    </div>
  );
}

export default UserProfileWithImmer;