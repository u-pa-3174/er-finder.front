import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import axios from "axios";
import Cookies from "js-cookie";

interface User {
  id: number;
  name: string;
  email: string;
  hospital_id: number | null;
}

const MyHospitalLink = () => {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const response = await axios.get<User>("http://localhost:3000/api/v1/login_user", {
          headers: {
            'Content-Type': 'application/json',
            'access-token': Cookies.get('access-token') || '',
            client: Cookies.get('client') || '',
            uid: Cookies.get('uid') || '',
          },
        });
        setUser(response.data);
      } catch (error) {
        console.error("Error fetching current user:", error);
      }
    };

    fetchCurrentUser();
  }, []);

  const handleLinkClick = () => {
    if (user && user.hospital_id) {
      router.push(`http://localhost:9000/${user.hospital_id}/edit`);
    } else {
      alert("病院IDが見つかりませんでした");
    }
  };

  return (
    <div>
      <h1>ユーザーページ</h1>
      {user ? (
        <div>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
          <p>病院id: {user.hospital_id}</p>
          <button onClick={handleLinkClick}>自分の病院</button>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default MyHospitalLink;
