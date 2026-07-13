function Button({
                    children,
                    onClick,
                    type = "button",
                    variant = "primary",
                    className = "",
                    disabled = false
                }) {

    const variants = {

        primary:
            "bg-black text-white hover:bg-gray-800",

        secondary:
            "bg-white border border-gray-300 hover:bg-gray-100",

        danger:
            "bg-red-600 text-white hover:bg-red-700"

    };

    return (

        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`
                px-6
                py-3
                rounded-xl
                font-medium
                transition
                ${variants[variant]}
                ${className}
            `}
        >

            {children}

        </button>

    );

}

export default Button;