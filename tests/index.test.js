const axios = require('axios');

function sum(a, b){
    return a + b
}

const BACKEND_URL = 'http://localhost:3000';

// describe("Authentication", () => {
//     test('User is able to sign up',async () => {
//         const username = "Aliyaan" + Math.random();
//         const password = "123456";

//         const response = await axios.post(`${BACKEND_URL}/api/v1/signup`,{
//             username,
//             password,
//             type: "Admin"
//         })

//         expect(response.status).toBe(200);

//         const updatedResponse = await axios.post(`${BACKEND_URL}/api/v1/signup`,{
//             username,
//             password,
//             type: "admin"
//         })

//         expect(updatedResponse.status).toBe(400);
//     })

//     test('Signup request fails if the username is empty', async () => {
//         const username = `Aliyaan-${Math.random()}`;
//         const password = "123456";

//         const response = axios.post(`${BACKEND_URL}/api/v1/signup`,{
//             username
//         })
//     })

//     test('Signin succeeds if the username and password are correct', async () => {
//         const username = `Aliyaan-${Math.random()}`;
//         const password = "123456";

//          await axios.post(`${BACKEND_URL}/api/v1/signup`,{
//             username,
//             password
//         });

//         await axios.post(`${BACKEND_URL}/api/v1/signin`,{
//             username,
//             password
//         });

//         expect(response.status0).toBe(200);
//         expect(response.body.token).toBeDefined();
        
//     })

//     test('Signin fails if the username and password is incorrect', async () => {
//         const username = `Aliyaan-${Math.random()}`;
//         const  password = "123456"

//         await axios.post(`${BACKEND_URL}/api/v1/signup`,{
//             username,
//             password
//         });

//         const response = await axios.post(`${BACKEND_URL}/api/v1/signin`,{
//             username: "WrongUsername",
//             password
//         })

//         expect(response.statusCode).toBe(403);
//     })
// })

describe("User Information endpoints",() => {
    beforeAll(async () => {
        const username = `Aliyaan-${Math.random()}`;
        const password = "123456"

        await axios.post(`${BACKEND_URL}/api/v1/signup`,{
            username,
            password
            type: "Admin"
        });

        await axios.post(`${BACKEND_URL}/api/v1/signin`,{
            username,
            password
        });
    })

    test("test 1", () => {
        expect(1).toBe(1);
    })

    test("test 2", () => {
        expect(1).toBe(1);
    })

})

