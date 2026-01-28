import React from "react";
import { useEffect, useState } from "react";

function Github() {
  const [data, setData] = useState([]);
  useEffect(() => {
    fetch("https://api.github.com/users/hiteshchoudhary")
      .then((res) => res.json())
      .then((data) => setData(data.followers));
  }, []);
  console.log(data);

  return (
    <div className="bg-gray-600 text-white text-3xl p-4 m-4">
      Github Followers: {data}
      <img
        src="https://avatars.githubusercontent.com/u/11613311?v=4"
        alt="Avatar"
        className="w-50 rounded-full mt-12 mx-auto block"
      ></img>
    </div>
  );
}

export default Github;
