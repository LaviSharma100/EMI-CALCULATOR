import { useForm } from "react-hook-form";
export function HookFormDemo(){
    const{register,handleSubmit,formState:{errors}}= useForm();
    const submit = (values)=>{
        console.log(values);
    }
    return(
        <div className="container-fluid d-flex justify-content-center border border-1 w-25 mt-4 bg-success-subtle rounded rounded-1">
           <div className="my-2">
            <h1>Hook Form</h1>
            <form onSubmit={handleSubmit(submit)}>
                <dl>
                    <dt>UserName</dt>
                    <dd><input type="text" className="form-control" name="UserName" placeholder="enter-username" {...register("UserName",{required:true,minLength:4,maxLength:10})}/></dd>
                    <dd>
                    {errors.UserName?.type === "required"
                    ? <span className="text-danger">User Name is Required</span>
                    :errors.UserName?.type === "minLength"
                    ?<span className="text-danger">Minimum Length is 4</span>
                    :errors.UserName?.type === "maxLength"
                    ? <span className="text-danger">Maximum Length is 10</span>
                    :null
                    }
                    </dd>
                    <dt>Mobile</dt>
                      <dd><input type="text" name="Mobile" className="form-control" placeholder="enter-mobile" {...register("Mobile",{required:true,pattern:/\+91\d{10}/})}/></dd>
                      <dd>
                      {errors.Mobile?.type === "required" &&
                       <span className="text-danger">Mobile is Required</span>}
                      {errors.Mobile?.type === "pattern"&&
                       <span className="text-danger">Format must be +91 followed by 10 digits</span>  
                        }
                      </dd>
                      <dt>Age</dt>
                      <input type="number" name="Age" className="form-control" placeholder="enter-age" {...register("Age",{required:true,min:15,max:30})} />
                    <dd>
     
                  {errors.Age?.type === "required"
                  ? <span className="text-danger">Age is Required</span>
                  :errors.Age?.type === "min"
                  ?<span className="text-danger">Minimum Length is 15</span>
                  :errors.Age?.type === "max"
                  ? <span className="text-danger">Maximum Length is 30</span>
                  :null}
               
                      </dd>
                      <dt>City</dt>
                      <dd>
                        <select name="City" className="form-select" {...register("City",{required:true})}>
                            <option value="">Select City</option>
                            <option>Delhi</option>
                            <option>Hyd</option>
                            <option>Bengaluru</option>
                            <option>Chennai</option>
                        </select>
                      </dd>
                      <dd>
                    {errors.City?.type === "required" && <span className="text-danger">City is Required</span>}
                      </dd>
                </dl>
                <button type="submit" className="btn btn-success text-white">Submit</button>
            </form>
        </div>
         </div>
    )
}