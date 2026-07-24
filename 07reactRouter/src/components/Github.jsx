import React from "react";
import { useLoaderData } from "react-router-dom";

function Github() {
  const data = useLoaderData();
  // const [data, setData] = React.useState([]);

  // useEffect(() => {
  //   fetch("https://api.github.com/users/hiteshchaudhary")
  //     .then((response) => response.json())
  //     .then((dat) => {
  //       console.log(data);
  //       setData(data);
  //     });
  // }, []);
  return (
    <div className="text-center m-4 bg-gray-700 text-white text-3xl p-4">
      Github followers : {data.followers}
      <img src={data.avatar_url} width={300} height={300} alt="" />
    </div>
  );
}

export default Github;

export const githubInfoLoader = async () => {
  const response = await fetch("https://api.github.com/users/DevPranavJad700");
  return response.json();
};
