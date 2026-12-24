import React from "react";
import Navbar from "./components/Navbar";
import UserCard from "./components/UserCard";
import { useState } from "react";
import CreateUserForm from "./components/CreateUserForm";
import { useForm } from "react-hook-form";
import { useId } from "react";
const App = () => {
  const [userId, setUserId] = useState(null);
  const {
    register,
    reset,
    formState: { errors },
    handleSubmit,
  } = useForm({
    defaultValues: { id: "", name: "", email: "", contact: "", image: "" },
  });
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Ali Khan",
      email: "ali@example.com",
      contact: "+92 300 1234567",
      image: "https://i.pravatar.cc/300?img=12",
    },
    {
      id: 2,
      name: "Ahmed Shah",
      email: "ahmed@example.com",
      contact: "+92 321 7654321",
      image: "https://i.pravatar.cc/300?img=13",
    },
    {
      id: 3,
      name: "Sara Ahmed",
      email: "sara@example.com",
      contact: "+92 333 9876543",
      image: "https://i.pravatar.cc/300?img=47",
    },
    {
      id: 4,
      name: "Usman Malik",
      email: "usman@example.com",
      contact: "+92 301 4567890",
      image: "https://i.pravatar.cc/300?img=14",
    },
    {
      id: 5,
      name: "Ayesha Noor",
      email: "ayesha@example.com",
      contact: "+92 322 6543210",
      image: "https://i.pravatar.cc/300?img=48",
    },
    {
      id: 6,
      name: "Hassan Ali",
      email: "hassan@example.com",
      contact: "+92 312 9876543",
      image: "https://i.pravatar.cc/300?img=15",
    },
    {
      id: 7,
      name: "Fatima Zahra",
      email: "fatima@example.com",
      contact: "+92 334 1122334",
      image: "https://i.pravatar.cc/300?img=49",
    },
    {
      id: 8,
      name: "Bilal Ahmed",
      email: "bilal@example.com",
      contact: "+92 303 2233445",
      image: "https://i.pravatar.cc/300?img=16",
    },
    {
      id: 9,
      name: "Zainab Khan",
      email: "zainab@example.com",
      contact: "+92 315 3344556",
      image: "https://i.pravatar.cc/300?img=50",
    },
    {
      id: 10,
      name: "Hamza Sheikh",
      email: "hamza@example.com",
      contact: "+92 320 4455667",
      image: "https://i.pravatar.cc/300?img=17",
    },
    {
      id: 11,
      name: "Usama Tariq",
      email: "usama@example.com",
      contact: "+92 302 5566778",
      image: "https://i.pravatar.cc/300?img=18",
    },
    {
      id: 12,
      name: "Maryam Iqbal",
      email: "maryam@example.com",
      contact: "+92 323 6677889",
      image: "https://i.pravatar.cc/300?img=51",
    },
    {
      id: 13,
      name: "Danish Khan",
      email: "danish@example.com",
      contact: "+92 313 7788990",
      image: "https://i.pravatar.cc/300?img=19",
    },
    {
      id: 14,
      name: "Hira Malik",
      email: "hira@example.com",
      contact: "+92 335 8899001",
      image: "https://i.pravatar.cc/300?img=52",
    },
    {
      id: 15,
      name: "Farhan Abbas",
      email: "farhan@example.com",
      contact: "+92 304 9900112",
      image: "https://i.pravatar.cc/300?img=20",
    },
    {
      id: 16,
      name: "Maham Noor",
      email: "maham@example.com",
      contact: "+92 316 1011121",
      image: "https://i.pravatar.cc/300?img=53",
    },
    {
      id: 17,
      name: "Saad Hussain",
      email: "saad@example.com",
      contact: "+92 324 1213141",
      image: "https://i.pravatar.cc/300?img=21",
    },
    {
      id: 18,
      name: "Iqra Ahmed",
      email: "iqra@example.com",
      contact: "+92 305 1415161",
      image: "https://i.pravatar.cc/300?img=54",
    },
    {
      id: 19,
      name: "Omar Farooq",
      email: "omar@example.com",
      contact: "+92 317 1617181",
      image: "https://i.pravatar.cc/300?img=22",
    },
    {
      id: 20,
      name: "Noor Fatima",
      email: "noor@example.com",
      contact: "+92 325 1819202",
      image: "https://i.pravatar.cc/300?img=55",
    },
    {
      id: 21,
      name: "Adnan Shah",
      email: "adnan@example.com",
      contact: "+92 306 2021222",
      image: "https://i.pravatar.cc/300?img=23",
    },
    {
      id: 22,
      name: "Laiba Khan",
      email: "laiba@example.com",
      contact: "+92 318 2223242",
      image: "https://i.pravatar.cc/300?img=56",
    },
    {
      id: 23,
      name: "Taha Malik",
      email: "taha@example.com",
      contact: "+92 326 2425262",
      image: "https://i.pravatar.cc/300?img=24",
    },
    {
      id: 24,
      name: "Anaya Siddiqui",
      email: "anaya@example.com",
      contact: "+92 307 2627282",
      image: "https://i.pravatar.cc/300?img=57",
    },
    {
      id: 25,
      name: "Waleed Ahmed",
      email: "waleed@example.com",
      contact: "+92 319 2829303",
      image: "https://i.pravatar.cc/300?img=25",
    },
    {
      id: 26,
      name: "Mariam Shah",
      email: "mariam@example.com",
      contact: "+92 327 3031323",
      image: "https://i.pravatar.cc/300?img=58",
    },
    {
      id: 27,
      name: "Kashif Ali",
      email: "kashif@example.com",
      contact: "+92 308 3233343",
      image: "https://i.pravatar.cc/300?img=26",
    },
    {
      id: 28,
      name: "Eman Noor",
      email: "eman@example.com",
      contact: "+92 310 3435363",
      image: "https://i.pravatar.cc/300?img=59",
    },
    {
      id: 29,
      name: "Rehan Khan",
      email: "rehan@example.com",
      contact: "+92 328 3637383",
      image: "https://i.pravatar.cc/300?img=27",
    },
    {
      id: 30,
      name: "Alina Ahmed",
      email: "alina@example.com",
      contact: "+92 309 3839404",
      image: "https://i.pravatar.cc/300?img=60",
    },
    {
      id: 31,
      name: "Shahzaib Malik",
      email: "shahzaib@example.com",
      contact: "+92 311 4041424",
      image: "https://i.pravatar.cc/300?img=28",
    },
    {
      id: 32,
      name: "Dua Fatima",
      email: "dua@example.com",
      contact: "+92 329 4243444",
      image: "https://i.pravatar.cc/300?img=61",
    },
    {
      id: 33,
      name: "Arslan Khan",
      email: "arslan@example.com",
      contact: "+92 314 4445464",
      image: "https://i.pravatar.cc/300?img=29",
    },
    {
      id: 34,
      name: "Sana Tariq",
      email: "sana@example.com",
      contact: "+92 330 4647484",
      image: "https://i.pravatar.cc/300?img=62",
    },
    {
      id: 35,
      name: "Rizwan Ahmed",
      email: "rizwan@example.com",
      contact: "+92 332 4849505",
      image: "https://i.pravatar.cc/300?img=30",
    },
    {
      id: 36,
      name: "Areeba Noor",
      email: "areeba@example.com",
      contact: "+92 336 5051525",
      image: "https://i.pravatar.cc/300?img=63",
    },
    {
      id: 37,
      name: "Noman Ali",
      email: "noman@example.com",
      contact: "+92 337 5253545",
      image: "https://i.pravatar.cc/300?img=31",
    },
    {
      id: 38,
      name: "Mehwish Khan",
      email: "mehwish@example.com",
      contact: "+92 338 5455565",
      image: "https://i.pravatar.cc/300?img=64",
    },
    {
      id: 39,
      name: "Fahad Sheikh",
      email: "fahad@example.com",
      contact: "+92 339 5657585",
      image: "https://i.pravatar.cc/300?img=32",
    },
    {
      id: 40,
      name: "Sadia Malik",
      email: "sadia@example.com",
      contact: "+92 340 5859606",
      image: "https://i.pravatar.cc/300?img=65",
    },
    {
      id: 41,
      name: "Imran Shah",
      email: "imran@example.com",
      contact: "+92 341 6061626",
      image: "https://i.pravatar.cc/300?img=33",
    },
    {
      id: 42,
      name: "Komal Ahmed",
      email: "komal@example.com",
      contact: "+92 342 6263646",
      image: "https://i.pravatar.cc/300?img=66",
    },
    {
      id: 43,
      name: "Ahsan Raza",
      email: "ahsan@example.com",
      contact: "+92 343 6465666",
      image: "https://i.pravatar.cc/300?img=34",
    },
    {
      id: 44,
      name: "Nimra Khan",
      email: "nimra@example.com",
      contact: "+92 344 6667686",
      image: "https://i.pravatar.cc/300?img=67",
    },
    {
      id: 45,
      name: "Zubair Ahmed",
      email: "zubair@example.com",
      contact: "+92 345 6869707",
      image: "https://i.pravatar.cc/300?img=35",
    },
    {
      id: 46,
      name: "Hafsa Noor",
      email: "hafsa@example.com",
      contact: "+92 346 7071727",
      image: "https://i.pravatar.cc/300?img=68",
    },
    {
      id: 47,
      name: "Kamran Ali",
      email: "kamran@example.com",
      contact: "+92 347 7273747",
      image: "https://i.pravatar.cc/300?img=36",
    },
    {
      id: 48,
      name: "Rida Fatima",
      email: "rida@example.com",
      contact: "+92 348 7475767",
      image: "https://i.pravatar.cc/300?img=69",
    },
    {
      id: 49,
      name: "Salman Khan",
      email: "salman@example.com",
      contact: "+92 349 7677787",
      image: "https://i.pravatar.cc/300?img=37",
    },
    {
      id: 50,
      name: "Zoya Ahmed",
      email: "zoya@example.com",
      contact: "+92 350 7879808",
      image: "https://i.pravatar.cc/300?img=70",
    },
  ]);
  const [toggle, setToggle] = useState(false);
  //onSubmit
  const formData = (data) => {
    console.log("mein form data mein ho", userId);
    if (userId !== null) {
      console.log("Mein to chal gaya...");
      setUsers((prev) => {
        return prev.map((user) =>
          user.id === userId ? { ...user, ...data } : user,
        );
      });
      setUserId(null);
    } else {
      setUsers((prev) => [...prev, data]);
    }

    setToggle((prev) => !prev);
    reset({ id: "", name: "", email: "", contact: "", image: "" });
  };
  //To delete a user.
  const deleteUser = (userId) => {
    setUsers((prev) => {
      return prev.filter((user) => user.id !== Number(userId));
    });
  };

  const updateUser = (id) => {
    setUserId(Number(id));
    const foundUser = users.find((user) => user.id === Number(id));
    if (!foundUser) return;
    setToggle((prev) => !prev);
    reset({
      id: foundUser.id,
      name: foundUser.name,
      email: foundUser.email,
      contact: foundUser.contact,
      image: foundUser.image,
    });
  };
  return (
    <div className="min-h-screen bg-gray-600 p-2">
      <Navbar setToggle={setToggle} />
      {toggle ? (
        <div className="flex flex-wrap gap-3 p-2">
          {users.map((user) => {
            return (
              <UserCard
                user={user}
                key={user.id}
                deleteUser={deleteUser}
                updateUser={updateUser}
              />
            );
          })}
        </div>
      ) : (
        <div>
          <CreateUserForm
            setToggle={setToggle}
            setUsers={setUsers}
            register={register}
            reset={reset}
            formData={formData}
            handleSubmit={handleSubmit}
            errors={errors}
          />
        </div>
      )}
    </div>
  );
};

export default App;
