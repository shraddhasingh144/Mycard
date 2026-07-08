 export function Home({ getData, users }) {
  return (
    <>
      <h1>Home Page</h1>

      <button onClick={getData}>Get Data</button>

      {users.map((user) => (
        <h3 key={user.id}>{user.name}</h3>
      ))}
    </>
  );
}

export default Home;