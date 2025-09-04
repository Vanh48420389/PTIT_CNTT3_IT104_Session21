import React from 'react'

export default function Exercise05() {
    return (
        <div className="flex items-center justify-center ">
            <div className="relative w-80 h-48 bg-blue-100 rounded-lg p-4">

                <div className="relative w-full h-full bg-blue-200 rounded-lg shadow-md p-4">
                    <h3 className="text-blue-700 font-semibold">Relative parent</h3>

                    <button className="absolute left-1 bottom-1 bg-blue-500  text-white font-medium rounded-lg px-4 py-2 ">
                        Absolute child
                    </button>
                </div>
            </div>
        </div>
    )
}
