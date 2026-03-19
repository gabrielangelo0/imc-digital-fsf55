import React from 'react'

function Subtitle({ children }) {
    return (
        <p className="text-sm text-gray-500 mb-8">
            {children}
        </p>
    )
}

export default Subtitle
