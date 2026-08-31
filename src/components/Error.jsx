import { useRouteError } from "react-router"
const Error = ()=>{
    const err = useRouteError();

    
    return(
        <div className="error-container">
            <h1>Opps........!</h1>
            <h3>{err.error?.message}</h3>
        </div>
    )
}
export default Error;