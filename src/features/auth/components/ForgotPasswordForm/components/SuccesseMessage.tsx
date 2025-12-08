import { MdDone } from "react-icons/md";
import { Link } from "react-router-dom";

const SuccessMessage = () => {
  return (
    <main className="flex justify-center items-center h-screen bg-gray-100 dark:bg-gray-900 transition-colors">
      <section className="w-96 p-6 rounded-xl bg-white dark:bg-gray-800 shadow-md">
        
        {/* Success Icon */}
        <div
          aria-label="Success Icon"
          className="flex justify-center items-center text-5xl text-green-500 dark:text-green-400"
        >
          <MdDone />
        </div>

        {/* Message */}
        <header className="text-center mt-3">
          <h1 className="text-xl font-bold text-gray-800 dark:text-white">
            Successfully
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 leading-relaxed">
            Your request has been sent to the Admin. You will receive your new
            password soon.
          </p>
        </header>

        {/* Button */}
        <Link to="/">
          <button
            className="mt-5 p-2 w-full cursor-pointer rounded-md text-white font-bold 
                       bg-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700 
                       transition-colors"
          >
            Go Back
          </button>
        </Link>
      </section>
    </main>
  );
};

export default SuccessMessage;
