import React from "react"
import {
    PiNumberCircleOne,
    PiNumberCircleTwo,
    PiNumberCircleThree,
    PiNumberCircleFour,
    PiNumberCircleFive,
    PiCircle
} from "react-icons/pi"

// Function to map the rating value to the PiNumberCircle icon
const getPiNumberCircle = (rating, iconSize) => {
    switch (Number(rating)) {
        case 1:
            return <PiNumberCircleOne size={iconSize} />
        case 2:
            return <PiNumberCircleTwo size={iconSize} />
        case 3:
            return <PiNumberCircleThree size={iconSize} />
        case 4:
            return <PiNumberCircleFour size={iconSize} />
        case 5:
            return <PiNumberCircleFive size={iconSize} />
        default:
            return <PiCircle size={iconSize} /> // Default case if no valid rating is provided
    }
}

export default getPiNumberCircle