import React from 'react';
import Users from '../Users/Users';
import { Link } from 'react-router';

const User = ({user}) => {
    const {id , name, email, phone} = user;
const userstyle = {
    border : '2px solid yellow',

    borderRadius :'20px',
    padding : '10px',
    margin : '10px'

}
    return (
        <div style={userstyle}>
            <h3>{name}</h3>
            <p>Email: {email}</p>
            <p><small>phone: {phone}</small></p>
            <Link to={`/users/${id}`}  >UserDetails</Link>
        </div>
    );
};

export default User;