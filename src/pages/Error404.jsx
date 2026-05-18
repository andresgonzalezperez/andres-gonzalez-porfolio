import { Link } from "react-router-dom";

function Error404() {
  return (
    <div className="error404-container">
      <h1 className="error404-title">Page Not Found</h1>

      <p className="error404-text">
        Oops! This page doesn't exist.{" "}
        <Link to="/" className="error404-link">Click here</Link> to return to the home page,
        or try the advice from our brilliant IT Crowd below:
      </p>

      <div className="error404-gif-wrapper">
        <img
          className="error404-gif"
          src="https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExam91b3dwa3owZ2NmeDd4MGVoZjRseHE2Z2ZmbGRoanpwNDludmQzciZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/FspLvJQlQACXu/giphy.gif"
          alt="IT Crowd GIF"
        />
      </div>
    </div>
  );
}

export default Error404;
