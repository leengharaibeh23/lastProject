import img1 from './assets/profile.avif'
const Card = ({ name = "Guest", age = 18, isEnrolled }) => {
    return (
        <div className="card">
            <img src={img1} alt="" />
            <p>Name: {name}</p>
            <p>Age:{age} </p>
            <p>Enrolled: {isEnrolled ? 'yes' : 'no'}</p>
        </div>
    )
}

export default Card
