import Login from "../components/forms/login";
import Register from "../components/forms/Register";
import { useParams } from "react-router-dom";
function Auth() {
  const { typeAuth } = useParams();

  if (typeAuth == "login") {
    return (
      <div>
        <Login />
      </div>
    );
  } else if (typeAuth == "register") {
    return (
      <div>
        <Register />
      </div>
    );
  }
}

export default Auth;
