import React from "react";

function ProfileCard() {
  return (
    <div style={styles.card}>
      <img
        src="https://static.vecteezy.com/system/resources/thumbnails/048/747/985/small/a-young-woman-with-long-brown-hair-is-wearing-a-black-blazer-and-white-shirt-looking-directly-at-the-camera-photo.jpg"
        alt="profile"
        style={styles.image}
      />
      <h2> Bodugu Jyothsna</h2>
      <p style={{color:"green"}}>MERN Developer</p>
      <p style={{color:"blue"}}>Suthra technologies</p>
      
    </div>
  );
}

const styles = {
  card: {
    width: "250px",
    padding: " 20px",
    borderRadius: "20px",
    boxShadow: "0 4px 5px",
    textAlign: "center",
    margin: "20px auto",
  },
  image: {
    width: "100px",
    height: "100px",
    borderRadius: "75%",
  },
};

export default ProfileCard;