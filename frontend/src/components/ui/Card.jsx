function Card({ title, children }) {

    return (

        <div className="bg-white rounded-2xl shadow-sm border p-6">

            {title && (

                <h2 className="text-xl font-semibold mb-6">

                    {title}

                </h2>

            )}

            {children}

        </div>

    );

}

export default Card;