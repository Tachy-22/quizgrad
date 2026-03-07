
import LoginForm from "@/componets/LoginForm"
import Image from "next/image"

const page = () => {
    return (
        <div className="h-full grid grid-cols-2">
            <div className=" w-full p-12  h-full bg-white flex flex-col gap-12">
                <div className=" w-[20rem] mx-auto relative h-20">
                    <Image alt="quizgrad_logo" fill src="/svgs/logo.svg" />
                </div>
                <p className=" w-fit mx-auto text-quiz-dark-gray text-center">
                    Welcome  back! ,<br />
                    Please login/Signup to your account.
                </p>
                <LoginForm />

            </div>
            <div className=" w-full h-full bg-[radial-gradient(70.95%_70.95%_at_50%_50%,rgba(255,255,255,0.41)_16.55%,rgba(243,243,243,0.41)_32.78%)] flex justify-center items-center">
                <Image src="/svgs/graduate-hat.svg" width={"316"} height={"261"} alt="auth-illustration" className="w-[80%]" />
            </div>

        </div>
    )
}

export default page