import { use } from "react";

function Users2({ userPromise }) {
  const users = use(userPromise);
  return (
    <div>
      {users.map((user) => (
        <div key={user.id}>
          <h3>name : {user.name}</h3>
          <p> email : {user.email}</p>
        </div>
      ))}
    </div>
  );
}

export default Users2;
