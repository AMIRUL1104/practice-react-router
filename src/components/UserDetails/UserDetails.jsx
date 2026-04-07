import { useLoaderData } from "react-router";

function UserDetails() {
  const user = useLoaderData();
  //   console.log(user);
  let card = {
    margin: "12px",
    padding: "15px",
    border: " 1px solid blue",
  };
  const { id, name, email, phone } = user;
  return (
    <div style={card} key={id}>
      <h3> Name : {name}</h3>
      <h3> email : {email}</h3>
      <h3> phone :{phone}</h3>
    </div>
  );
}

export default UserDetails;
