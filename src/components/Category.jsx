import React from 'react'

function Category({ color, label, range }) {
    return (
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
                <span className={"w-3 h-3 rounded-full " + color}></span>
                <p className="text-sm">{label}</p>
            </div>
            <p className="text-sm text-gray-400">{range}</p>
        </div>
    )
}

export default Category
