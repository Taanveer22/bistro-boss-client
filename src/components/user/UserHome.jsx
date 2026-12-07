import useAuth from "../../hooks/useAuth";

const UserHome = () => {
  const { user } = useAuth();

  return (
    <div>
      <div className="text-3xl font-medium mb-8">
        {user ? (
          <h1>Hi, Welcome {user?.displayName}</h1>
        ) : (
          <h1>Hi, Welcome User</h1>
        )}
      </div>
    </div>
  );
};

export default UserHome;
