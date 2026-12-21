import { use } from "react";

const Pricing_Options = ({ pricing_Promise }) => {
    const pricing_Data = use(pricing_Promise);
    console.log(pricing_Data);
    return (
        <div>
            
        </div>
    );
};

export default Pricing_Options;