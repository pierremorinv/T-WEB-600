import { useState } from "react";
import { PiTrademarkThin } from "react-icons/pi";
import { useNavigate } from "react-router-dom";

export default function SignUp() {
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [login, setLogin] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("submitted");
    console.log({ login, firstname, lastname, email, password });

    try {
      const response = await fetch("http://localhost:8000/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ login, firstname, lastname, email, password }),
      });
      if (response.ok) {
        const data = await response.json();
        console.log("User registered successfully", data);
        localStorage.setItem("token", data.token);
        console.log("token", data.token);
        navigate("/home");
      } else {
        console.error("Error registering user, status:", response.status);
        const data = await response.json();
        console.error("Response body:", data);
      }
    } catch (error) {
      console.error("Fetch failed", error);
    }
  };

  return (
    <section>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5 col-xxl-4">
            <div className="card border border-light-subtle rounded-3 shadow-sm">
              <div className="card-body">
                <div className="text-center mb-3">
                  <a href="#!">
                    <img
                      src="../../public/loglogo.png"
                      alt="BootstrapBrain Logo"
                      width="200"
                      height="80"
                    />
                  </a>
                </div>
                <h2 className="fs-6 fw-normal text-center text-secondary mb-4">
                  Sign up
                </h2>
                <form onSubmit={handleSubmit}>
                  <div className="overflow-hidden"></div>
                  <div className="col-12">
                    <div className="col-12">
                      <div className="form-floating mb-3">
                        <input
                          type="email"
                          className="form-control"
                          name="signup[email]"
                          id="email"
                          placeholder="name@example.com"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                        <label htmlFor="email" className="form-label">
                          Email
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="col-12">
                      <div className="form-floating mb-3">
                        <input
                          type="name"
                          className="form-control"
                          name="signup[login]"
                          id="login"
                          placeholder="Login"
                          value={login}
                          onChange={(e) => setLogin(e.target.value)}
                          required
                        />
                        <label htmlFor="name" className="form-label">
                          Login
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="col-12">
                      <div className="form-floating mb-3">
                        <input
                          type="name"
                          className="form-control"
                          name="signup[fname]"
                          id="fname"
                          placeholder="Olivier"
                          value={firstname}
                          onChange={(e) => setFirstname(e.target.value)}
                          required
                        />
                        <label htmlFor="name" className="form-label">
                          First name
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="col-12">
                      <div className="form-floating mb-3">
                        <input
                          type="name"
                          className="form-control"
                          name="signup[lname]"
                          id="lname"
                          placeholder="Lemaitre"
                          value={lastname}
                          onChange={(e) => setLastname(e.target.value)}
                          required
                        />
                        <label htmlFor="name" className="form-label">
                          Last name
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-floating mb-3">
                      <input
                        type="password"
                        className="form-control"
                        name="signup[password]"
                        id="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                      <label htmlFor="password" className="form-label">
                        Password
                      </label>
                    </div>
                  </div>
                  {/* <div className="col-12">
                    <div className="form-floating mb-3">
                      <input
                        type="password"
                        className="form-control"
                        name="signup[Cpassword]"
                        id="Cpassword"
                        value=""
                        placeholder="Confirm your password"
                        required
                      />
                      <label htmlFor="password" className="form-label">
                        Confirm your password
                      </label>
                    </div>
                  </div> */}
                  <div className="col-12">
                    <a href="#!" className="link-primary text-decoration-none">
                      Forgot password?
                    </a>
                  </div>
                  <div className="col-12">
                    <div className="d-grid my-3">
                      <button className="btn btn-primary btn-lg" type="submit">
                        Sign Up
                      </button>
                    </div>
                  </div>
                  <div className="col-12">
                    <p className="m-0 text-secondary text-center">
                      You already have a account?{" "}
                      <a
                        href="/login"
                        className="link-primary text-decoration-none"
                      >
                        Log in
                      </a>
                    </p>
                  </div>
                  <div className="col-12">
                    <p className="m-0 text-secondary text-center pt-3 pb-0">
                      {" "}
                      <PiTrademarkThin />
                      2024 - BOYS’ FINNY MEALS{" "}
                      <a
                        href="https://www.youtube.com/watch?v=8ybW48rKBME&ab_channel=xyzmusic"
                        className="link-primary text-decoration-none"
                      >
                        CGV
                      </a>
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
