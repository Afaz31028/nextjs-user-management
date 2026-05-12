import React from 'react';

// const res= fetch('https://jsonplaceholder.typicode.com/users');
// const data= res.json();
// console.log(data)

const UsersPage = async() => {

    const res = await fetch('http://localhost:8000/users');
    const users= await res.json();
    console.log(users);
    // const userData= res.data;

    return (
        <div>
            <h1>Total Users: {users.length}</h1>
            <div className='grid grid-cols-3 gap-5'>
                {
                users.map(user=> (<div className='border p-5' key={user.id}>
                    <h1 className='text-2xl text-amber-400'>Name: {user.name}</h1>
                    <p> Age: {user.age}</p>
                </div>))
            }
            </div>
        </div>
    );
};

export default UsersPage;