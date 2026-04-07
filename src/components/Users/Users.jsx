import { Link, useLoaderData } from "react-router";

function Users() {
  const users = useLoaderData();
  //   console.log(users);
  let card = {
    margin: "12px",
    padding: "15px",
    border: " 1px solid blue",
  };
  return (
    <div>
      {users.map((i) => (
        <div style={card} key={i.id}>
          <h3> Name : {i.name}</h3>
          <Link to={`/users/${i.id}`}>show details</Link>
        </div>
      ))}
    </div>
  );
}

export default Users;
