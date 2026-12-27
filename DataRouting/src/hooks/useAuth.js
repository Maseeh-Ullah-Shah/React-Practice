import { useContext } from "react";
import { useForm } from "react-hook-form";
import { Auth } from "../context/AuthContext";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

export const useAuth = () => {
  const { registerUsers, setRegisterUsers, setLoggedInUser, loggedInUser } =
    useContext(Auth);
  const navigate = useNavigate();
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm();

  //Register Form
  const registerForm = (data) => {
    const user = registerUsers.find(
      (val) => val.email === data.email && val.name === data.name,
    );
    if (!user) {
      let arr = [...registerUsers, data];
      localStorage.setItem("registerUsers", JSON.stringify(arr));
      setRegisterUsers(arr);
      localStorage.setItem("loggedInUser", JSON.stringify(data));
      setLoggedInUser(data);
      toast.success("User registered successfully.");
      navigate("/main");
    } else if (
      user.email === loggedInUser.email &&
      user.password === loggedInUser.password
    ) {
      navigate("/main");
    } else {
      toast.error("User already exist!Please Login");
    }
    reset();
  };

  //Login Form
  const loginForm = (data) => {
    const user = registerUsers.find(
      (val) => val.email === data.email && val.password === data.password,
    );
    if (
      data.email === loggedInUser?.email &&
      data.password === loggedInUser.password
    ) {
      localStorage.setItem("loggedInUser", JSON.stringify(data));
      setLoggedInUser(data);
      toast.success("User logged in successfully...");
      navigate("/main");
    } else if (user) {
      localStorage.setItem("loggedInUser", JSON.stringify(data));
      setLoggedInUser(data);
      toast.success("User logged in successfully...");
      navigate("/main");
    } else {
      toast.error("Invalid Email or Password");
    }
    reset();
  };

  return {
    register,
    handleSubmit,
    errors,
    loginForm,
    registerForm
  };
};
