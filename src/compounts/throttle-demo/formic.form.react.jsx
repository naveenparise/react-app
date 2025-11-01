import { useFormik} from "formik";
import { useState } from "react";
import * as yup from "yup";

export function FormDemo(){

    const formik=useFormik({
        initialValues:
           {
             UserName:'',
             Mobile:'',
             City:''
           },
             validationSchema: yup.object({

             UserName: yup.string().required('User Name Required').min(4,'Name too short'),
            

             Mobile: yup.string().required('Mobile Required').matches(/\+91\d{10}/, 'Invalid Mobile'),
             
             }),
           onSubmit:(user)=>{
            console.log(user);
           }
        
    })
    return(
        <div className="container-fluid">
            <h3>Register Form</h3>
            <form onSubmit={formik.handleSubmit}>
                <dl>
                    <dt>User Name</dt>
                    <dd><input type="text" {...formik.getFieldProps("UserName")} name="UserName"/></dd>
                       <dd className="text-danger">{formik.errors.UserName}</dd>
                    <dt>Mobile</dt>
                    <dd><input type="text"{...formik.getFieldProps("mobile")} name="Mobile"/></dd>
                       <dd className="text-danger">{formik.errors.Mobile}</dd>
                    <dt>City</dt>
                    <dd><select {...formik.getFieldProps("City")} name="City" >
                          <option value="-1">Select City</option>

                            <option >Delhi</option>

                            <option>Hyd</option>

                        </select>

                    </dd>
                      <dd className="text-danger">{formik.errors.City}</dd>
                    
                </dl>
   <button disabled={(formik.isValid)?false:true} className="mx-2" type="submit">Register</button>
   <button className={(formik.touched)?'d-inline':'d-none'} disabled={(formik.dirty)?false:true} type="submit">wave</button>
   <button disabled={(formik.isValid)?false:true} className="mx-2" type="submit">Register</button>
   <button className={(formik.dirty)? 'd-inline':'d-none'} disabled={(formik.dirty)?false:true}type="submit">save</button>
            </form>
        </div>
    )
}