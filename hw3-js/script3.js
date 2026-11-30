let users = [
    {
        id: 1,
        name: "dima",
        username: 'dima77',
        email: '77dima@gmail.com',
        phone: '066772231',
        address: {
            city: 'Lviv',
            street: 'Shuroka Street',
            suite: 'apt.32',
            zipcode: '123456',
        }
    },
    {
        id: 2,
        name: "olya",
        username: 'olyuna',
        email: 'olyawork@gmail.com',
        phone: '069772121',
        address: {
            city: 'Lutsk',
            street: 'Sahaydachnogo Street',
            suite: 'apt.66',
            zipcode: '79888',
        }
    },
    {
        id: 3,
        name: "sasha",
        username: 'sashali',
        email: 'oleksandr987@gmail.com',
        phone: '09956743',
        address: {
            city: 'Kyiv',
            street: 'Dovzhenko Street',
            suite: 'apt.2',
            zipcode: '22086',
        }
    },
    {
        id: 4,
        name: "zakhar",
        username: 'zakhariy8899',
        email: 'zaknarbuliyls@gmail.com',
        phone: '08864531',
        address: {
            city: 'Kharkiv',
            street: 'Kulpa Street',
            suite: 'apt.59',
            zipcode: '18176',
        }
    }
];

document.write('<div class="users-box">');

for (const user of users) {
    console.log(user.id);
    console.log(user.name);
    console.log(user.username);
    console.log(user.email);
    console.log(user.phone);
    console.log(`${user.address.city} - ${user.address.street} - ${user.address.suite} - ${user.address.zipcode}`
    );
    console.log('');
    document.write(` <div class="user-block">
    <h2>${user.id} - ${user.name} - ${user.username}</h2>
    <h3>${user.email} - ${user.phone}</h3>
    <div class="address-block">
    <p>City - ${user.address.city}</p>
    <p>Street - ${user.address.street}</p>
    <p>Suite - ${user.address.suite}</p>
    <p>Zip code - ${user.address.zipcode}</p>
            </div>
        </div>
    `);
}
document.write('</div>');
