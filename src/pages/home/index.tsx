import { useDispatch, useSelector } from "react-redux"
import type { RootState } from '../../redux/store'
import { login, logout } from "../../redux/slices/auth";

type User = {
  id: string;
  name: string;
}

const Home = () => {

  const { value } = useSelector((state: RootState) => state.counter);
  const { user } = useSelector((state: RootState) => state.auth);

  const userValue: User = {
    id: "1",
    name: 'leap chanvuthy'
  }

  const dispatch = useDispatch();
  const handleLogin = () => {
    dispatch(login(userValue));
  }

  const handleLogout = () => {
    dispatch(logout());
  }

  return (
    <div className="w-lg mx-auto">
      <h1 className="text-3xl font-bold underline my-5">Welcome to Loukdo Seller Portal</h1>


      <p className="text-center">Counter State Value From Redux: {value}</p>
      <p className="text-center">Auth State Value From Redux user Id : {user?.id} , User Name : {user?.name}</p>


      <div className="flex justify-center my-5 items-center gap-5">
        <button className="bg-green-300 px-5 py-2 rounded-xl text-green-700 cursor-pointer" onClick={handleLogin}>Login</button>
        <button className="bg-red-300 px-5 py-2 rounded-xl text-red-700 cursor-pointer" onClick={handleLogout}>Logout</button>
      </div>


    </div>
  )
}

export default Home
