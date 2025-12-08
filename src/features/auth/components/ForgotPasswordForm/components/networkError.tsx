import { MdSignalWifiConnectedNoInternet1 } from "react-icons/md";
import { Link } from "react-router-dom";

const NoInternetMessage = () => {
  return (
    <main className="flex justify-center items-center h-screen bg-gray-100 dark:bg-gray-900 transition-colors">
      <section className="w-96 p-6 rounded-xl bg-white dark:bg-gray-800 shadow-md flex flex-col gap-4">
        
        {/* Warning Icon */}
        <div
          aria-label="No Internet Icon"
          className="flex justify-center items-center text-5xl text-red-500 dark:text-red-400"
        >
          <MdSignalWifiConnectedNoInternet1 />
        </div>

        {/* Message */}
        <header className="text-center">
          <h1 className="text-xl font-bold text-gray-800 dark:text-white">
            No Internet Connection
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 leading-relaxed">
            No Internet connection was found. Check your connection and try again.
          </p>
        </header>

        {/* Retry Button */}
        <Link to="/forgot-password">
          <button
            className="mt-4 p-2 w-full cursor-pointer rounded-md text-white font-bold 
                       bg-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700 
                       transition-colors"
          >
            Retry
          </button>
        </Link>

      </section>
    </main>
  );
};

export default NoInternetMessage;
