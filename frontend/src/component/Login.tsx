import { PiTrademarkThin } from "react-icons/pi";

export default function Login() {
    return (
        <section className=" py-3 py-md-5">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5 col-xxl-4">
                        <div className="card border border-light-subtle rounded-3 shadow-sm">
                            <div className="card-body p-3 p-md-4 p-xl-5">
                                <div className="text-center mb-3">
                                    <a href="#!">
                                        <img src="../../public/loglogo.png" alt="BootstrapBrain Logo" width="200" height="80" />
                                    </a>
                                </div>
                                <h2 className="fs-6 fw-normal text-center text-secondary mb-4">Sign in to your account</h2>
                                <form action="#!">
                                    <div className="row gy-2 overflow-hidden"></div>
                                    <div className="col-12">
                                        <div className="col-12">
                                            <div className="form-floating mb-3">
                                                <input type="email" className="form-control" name="email" id="email" placeholder="name@example.com" required />
                                                <label htmlFor="email" className="form-label">Email</label>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-12">
                                        <div className="form-floating mb-3">
                                            <input type="password" className="form-control" name="password" id="password" value="" placeholder="Password" required />
                                            <label htmlFor="password" className="form-label">Password</label>
                                        </div>
                                        <div className="col-12">
                                            <a href="#!" className="link-primary text-decoration-none">Forgot password?</a>

                                            <div className="col-12">
                                                <div className="d-grid my-3">
                                                    <button className="btn btn-primary btn-lg" type="submit">Log in</button>
                                                </div>
                                            </div>
                                            <div className="col-12">
                                                <p className="m-0 text-secondary text-center">Don't have an account? <a href="/signup" className="link-primary text-decoration-none">Sign up</a></p>
                                            </div>
                                            <div className="col-12">
                                                <p className="m-0 text-secondary text-center pt-3 pb-0"> <PiTrademarkThin />2024 - BOYS’ FINNY MEALS <a href="https://www.youtube.com/watch?v=8ybW48rKBME&ab_channel=xyzmusic" className="link-primary text-decoration-none">CGV</a></p>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section >

    )
}
