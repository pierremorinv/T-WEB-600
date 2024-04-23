import { PiTrademarkThin } from "react-icons/pi";

export default function SignUp() {
    return (
        <section>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5 col-xxl-4">
                        <div className="card border border-light-subtle rounded-3 shadow-sm">
                            <div className="card-body">
                                <div className="text-center mb-3">
                                    <a href="#!">
                                        <img src="../../public/loglogo.png" alt="BootstrapBrain Logo" width="200" height="80" />
                                    </a>
                                </div>
                                <h2 className="fs-6 fw-normal text-center text-secondary mb-4">Sign up</h2>
                                <form action="#!">
                                    <div className="overflow-hidden"></div>
                                    <div className="col-12">
                                        <div className="col-12">
                                            <div className="form-floating mb-3">
                                                <input type="email" className="form-control" name="signup[email]" id="email" placeholder="name@example.com" required />
                                                <label htmlFor="email" className="form-label">Email</label>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-12">
                                        <div className="col-12">
                                            <div className="form-floating mb-3">
                                                <input type="name" className="form-control" name="signup[fname]" id="fname" placeholder="Olivier" required />
                                                <label htmlFor="name" className="form-label">First name</label>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-12">
                                        <div className="col-12">
                                            <div className="form-floating mb-3">
                                                <input type="name" className="form-control" name="signup[lname]" id="lname" placeholder="Lemaitre" required />
                                                <label htmlFor="name" className="form-label">Last name</label>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-12">
                                        <div className="form-floating mb-3">
                                            <input type="password" className="form-control" name="signup[password]" id="password" value="" placeholder="Password" required />
                                            <label htmlFor="password" className="form-label">Password</label>
                                        </div>
                                    </div>
                                    <div className="col-12">
                                        <div className="form-floating mb-3">
                                            <input type="password" className="form-control" name="signup[Cpassword]" id="Cpassword" value="" placeholder="Confirm your password" required />
                                            <label htmlFor="password" className="form-label">Confirm your password</label>
                                        </div>
                                        <div className="col-12">
                                            <a href="#!" className="link-primary text-decoration-none">Forgot password?</a>

                                            <div className="col-12">
                                                <div className="d-grid my-3">
                                                    <button className="btn btn-primary btn-lg" type="submit">Sign Up</button>
                                                </div>
                                            </div>
                                            <div className="col-12">
                                                <p className="m-0 text-secondary text-center">You already have a account? <a href="/login" className="link-primary text-decoration-none">Log in</a></p>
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
