import { useLoaderData } from "react-router";

function Users() {
  const users = useLoaderData();
  //   console.log(users);

  return (
    <div>
      {users.map((i) => (
        <h3 key={i.id}> Name : {i.name}</h3>
      ))}
    </div>
  );
}

export default Users;
