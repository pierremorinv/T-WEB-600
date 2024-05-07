import { PiTrademarkThin } from "react-icons/pi";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(username, password);
    const token = localStorage.getItem("token");
    try {
      const response = await fetch("http://localhost:8000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ username, password }),
      });
      if (response.ok) {
        const data = await response.json();

        console.log("User logged in successfully", data);
        localStorage.setItem("token", data.token);
        console.log("token", data.token);
        navigate("/");
      } else {
        console.error("Error logging in user, status:", response.status);
        const data = await response.json();
        console.error("Response body:", data);
      }
    } catch (error) {
      console.error("Fetch failed", error);
    }
  };

  return (
    <section className=" py-3 py-md-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5 col-xxl-4">
            <div className="card border border-light-subtle rounded-3 shadow-sm">
              <div className="card-body p-3 p-md-4 p-xl-5">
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
                  Sign in to your account
                </h2>
                <form onSubmit={handleSubmit}>
                  <div className="row gy-2 overflow-hidden"></div>
                  <div className="col-12">
                    <div className="col-12">
                      <div className="form-floating mb-3">
                        <input
                          type="login"
                          className="form-control"
                          name="login"
                          id="login"
                          placeholder="login"
                          value={username}
                          onChange={(e) => setUsername(e.target.value)}
                          required
                        />
                        <label htmlFor="login" className="form-label">
                          Login
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-floating mb-3">
                      <input
                        type="password"
                        className="form-control"
                        name="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password"
                        required
                      />
                      <label htmlFor="password" className="form-label">
                        Password
                      </label>
                    </div>
                    <div className="col-12">
                      <a
                        href="#!"
                        className="link-primary text-decoration-none"
                      >
                        Forgot password?
                      </a>

                      <div className="col-12">
                        <div className="d-grid my-3">
                          <button
                            className="btn btn-primary btn-lg"
                            type="submit"
                          >
                            Log in
                          </button>
                        </div>
                      </div>
                      <div className="col-12">
                        <p className="m-0 text-secondary text-center">
                          Don't have an account?{" "}
                          <a
                            href="/signup"
                            className="link-primary text-decoration-none"
                          >
                            Sign up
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
                    </div>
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
