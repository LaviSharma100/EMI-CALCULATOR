export function NetflixHeader() {

    return (

        <header className="d-flex justify-content-between p-4">
            <div className="h1 text-danger">Netflix</div>
            <div className="d-flex align-item-center justify-content-center">

                <div>
                    <div className="input-group-sm">
                        <span className="bi bi-translate input-group-text">
                            <select className="form-select"><option>Language</option>
                            </select></span>
                    </div>

</div>
                
                <button className="btn btn-danger mx-2" style={{ height:'47px'}}>Sign In</button>
            </div>
        </header>


    )



}