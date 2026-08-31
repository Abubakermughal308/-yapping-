import React , {useContext} from 'react';

import UserContext from '../utilities/UserContext';
const UserPageCard =(props)=> {

const { userData } = props;
const { name, location, avatar_url } = userData;
    // const {loggedInUser}  = useContext(UserContext)
    // console.log("UserCrad",loggedInUser);
    
        
     

        return(
            
            
            <div className="flex mx-auto justify-center my-3 items-center w-4/12">
                <div className="w-16 h-16 border-none rounded-[50%]  mr-2.5">
                <img className="w-full overflow-hidden  rounded-[50%] " src={avatar_url} alt="IMAGE" />
                </div>
                <div className="text-xl font-bold">
                  <h3>  Name : {name}</h3>
                   <h3>  Location : {location}</h3>
               
                </div>
            </div>
          
        )
    }

export default UserPageCard;   