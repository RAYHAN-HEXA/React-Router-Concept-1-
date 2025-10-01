import React, { use } from 'react'; 

const Users2 = ({usersPromise}) => {

    const users = use(usersPromise)
    console.log("users2 suspense data laod ",users)
    return (
        <div>
            <h1>this users2</h1>
        </div>
    );
};

export default Users2;