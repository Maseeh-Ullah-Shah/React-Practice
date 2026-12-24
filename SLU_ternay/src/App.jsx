import React, { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import UserCard from "./components/UserCard";

const App = () => {
  const [toggle, setToggle] = useState(false);
  const [users, setUsers] = useState([
    {
      id: 1,
      image: "https://i.pravatar.cc/300?img=11",
      name: "Ali Ahmed",
      email: "ali.ahmed@example.com",
    },
    {
      id: 2,
      image: "https://i.pravatar.cc/300?img=12",
      name: "Sara Khan",
      email: "sara.khan@example.com",
    },
    {
      id: 3,
      image: "https://i.pravatar.cc/300?img=13",
      name: "Usman Malik",
      email: "usman.malik@example.com",
    },
    {
      id: 4,
      image: "https://i.pravatar.cc/300?img=14",
      name: "Ayesha Noor",
      email: "ayesha.noor@example.com",
    },
    {
      id: 5,
      image: "https://i.pravatar.cc/300?img=15",
      name: "Hamza Ali",
      email: "hamza.ali@example.com",
    },
    {
      id: 6,
      image: "https://i.pravatar.cc/300?img=16",
      name: "Fatima Zahra",
      email: "fatima.zahra@example.com",
    },
    {
      id: 7,
      image: "https://i.pravatar.cc/300?img=17",
      name: "Bilal Hussain",
      email: "bilal.hussain@example.com",
    },
    {
      id: 8,
      image: "https://i.pravatar.cc/300?img=18",
      name: "Hira Shah",
      email: "hira.shah@example.com",
    },
    {
      id: 9,
      image: "https://i.pravatar.cc/300?img=19",
      name: "Zain Abbas",
      email: "zain.abbas@example.com",
    },
    {
      id: 10,
      image: "https://i.pravatar.cc/300?img=20",
      name: "Maryam Iqbal",
      email: "maryam.iqbal@example.com",
    },
    {
      id: 11,
      image: "https://i.pravatar.cc/300?img=21",
      name: "Ahmed Raza",
      email: "ahmed.raza@example.com",
    },
    {
      id: 12,
      image: "https://i.pravatar.cc/300?img=22",
      name: "Zoya Tariq",
      email: "zoya.tariq@example.com",
    },
    {
      id: 13,
      image: "https://i.pravatar.cc/300?img=23",
      name: "Danish Khan",
      email: "danish.khan@example.com",
    },
    {
      id: 14,
      image: "https://i.pravatar.cc/300?img=24",
      name: "Mehwish Akram",
      email: "mehwish.akram@example.com",
    },
    {
      id: 15,
      image: "https://i.pravatar.cc/300?img=25",
      name: "Saad Ahmed",
      email: "saad.ahmed@example.com",
    },
    {
      id: 16,
      image: "https://i.pravatar.cc/300?img=26",
      name: "Noor Fatima",
      email: "noor.fatima@example.com",
    },
    {
      id: 17,
      image: "https://i.pravatar.cc/300?img=27",
      name: "Farhan Shah",
      email: "farhan.shah@example.com",
    },
    {
      id: 18,
      image: "https://i.pravatar.cc/300?img=28",
      name: "Iqra Ahmed",
      email: "iqra.ahmed@example.com",
    },
    {
      id: 19,
      image: "https://i.pravatar.cc/300?img=29",
      name: "Omar Siddiqui",
      email: "omar.siddiqui@example.com",
    },
    {
      id: 20,
      image: "https://i.pravatar.cc/300?img=30",
      name: "Laiba Malik",
      email: "laiba.malik@example.com",
    },
  ]);
  return (
    <div className="bg-gray-900 min-h-screen flex flex-wrap gap-2 p-2">
      {/* {
        toggle ?<Register setToggle = {setToggle} setUsers={setUsers} users={users} /> :<Login setToggle={setToggle} />
      } */}
      {
        users.map((user)=>{
          return <UserCard users={user} />
        })
      }
    </div>
  );
};

export default App;
