import { use } from "react";
import Pricing_Card from "./Pricing_Card";

const Pricing_Options = ({ pricing_Promise }) => {
    const pricing_Data = use(pricing_Promise);
    console.log(pricing_Data);
    return (
        <div>
            <h2 className="text-3xl font-bold text-center mb-8">Get our Membership</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {
                    
                    pricing_Data.map(pricing => <Pricing_Card pricing={pricing} key={pricing.id}></Pricing_Card> )
                }
                </div>
        </div>
    );
};

export default Pricing_Options;