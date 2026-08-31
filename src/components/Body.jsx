import useOnlineStatus from '../utilities/useOnlineStatus';
import WhatsOnYourMind from './WhatsOnYourMind';

import TopRatedResContainer from './TopRatedResContainer';
import ProductContainer from './ProductsContainer';
import RestaurantContainer from './RestaurantContainer';
const Body = ({inputText}) =>{
    const onlineStatus = useOnlineStatus();
    return onlineStatus === false ?   <h1>Seems like your internet is OFF</h1> :
    (
        <div>
           
            <WhatsOnYourMind/>
            <TopRatedResContainer/>
            {/* <ProductContainer/> */}
            <RestaurantContainer />

        </div>
    )
}
export default Body;