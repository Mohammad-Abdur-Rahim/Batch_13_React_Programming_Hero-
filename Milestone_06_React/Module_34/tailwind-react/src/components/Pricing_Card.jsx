
const Pricing_Card = ({ pricing }) => {
    return (
        <div className="card bg-base-100 border border-base-300 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

            <div className="card-body p-6">

                {/* Service Name */}
                <div className="flex justify-between items-center">
                    <h2 className="card-title text-xl font-bold">
                        {pricing.name}
                    </h2>

                    <span className="badge badge-primary badge-outline">
                        #{pricing.id}
                    </span>
                </div>

                {/* Description */}
                <p className="text-base-content/60 text-sm leading-6 mt-2 min-h-16">
                    {pricing.description}
                </p>

                {/* Price */}
                <div className="py-5 border-y border-base-300 my-3">
                    <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-extrabold text-primary">
                            ${pricing.price}
                        </span>

                        <span className="text-sm text-base-content/60">
                            {pricing.billingType === "monthly"
                                ? "/ month"
                                : "Starting from"}
                        </span>
                    </div>
                </div>

                {/* Features */}
                <div className="space-y-3 mb-5">
                    <h3 className="font-bold text-sm">
                        Service Includes:
                    </h3>

                    <ul className="space-y-3 text-sm text-base-content/70">
                        {pricing.features?.map((feature, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <span className="text-success font-bold">
                                    ✓
                                </span>
                                <span>{feature}</span>
                            </li>
                        )) || (
                            <li>Custom service based on your requirements.</li>
                        )}
                    </ul>
                </div>

                {/* Button */}
                <div className="card-actions mt-auto">
                    <a
                        href="#contact"
                        className="btn btn-primary w-full"
                    >
                        Get Started
                        <span>→</span>
                    </a>
                </div>

            </div>
        </div>
    );
};

export default Pricing_Card;
