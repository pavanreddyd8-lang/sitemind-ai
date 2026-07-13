function PageHeader({

                        title,

                        description,

                        action

                    }) {

    return (

        <div className="flex justify-between items-start mb-8">

            <div>

                <h1 className="text-3xl font-bold">

                    {title}

                </h1>

                <p className="text-gray-500 mt-2">

                    {description}

                </p>

            </div>

            {action}

        </div>

    );

}

export default PageHeader;