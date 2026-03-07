
const Input = ({ label, value, placeholder, type }: { label: string, value: string, placeholder: string, type: string }) => {
    return (
        <div className="group flex flex-col pl-4 border border-quiz-light-gray py-1 relative ">
            <div className="h-full w-1 group-hover:bg-quiz-yellow absolute top-0 left-0 transition duration-300" />
            <label className="text-quiz-dark-gray text-xs"> {label}</label>
            <input placeholder={placeholder} className=" focus:ring-0 focus:outline-none text-quiz-yellow" defaultValue={value} type={type} />

        </div>
    )
}

export default Input