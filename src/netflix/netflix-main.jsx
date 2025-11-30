export function NetflixMain() {
    return (
        <main>
            <p>Ready to watch? Enter your email to create or restart your membership.
            </p>
            <div className="d-flex justify-content-center">
                <div>
                    <div className="input-group input-group-lg">
                        <input type="email" className="form-control" placeholder="Your email address" />
                        <button className="btn btn-danger">Get Started <span className="bi bi-chevron-right"></span></button>

                    </div>
                </div>

            </div>

        </main>


    )

}