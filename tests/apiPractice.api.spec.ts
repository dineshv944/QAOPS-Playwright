import { test, expect } from '@playwright/test'

test('Playwright API CRUD Operations', async ({ request }) => {

    //GET Request
    const getreq = await request.get('https://dummyjson.com/products/1');
    expect(getreq.status()).toBe(200);
    const getbody = await getreq.json();
    console.log('GET BODY: ', getbody.title);
    expect(getbody.id).toBe(1);

    //POST Request
    const postreq = await request.post('https://dummyjson.com/products/add', {

        data: { title: 'Playwright Phone', price: 999 }
    });

    expect((postreq).status()).toBe(201);
    const postbody = await postreq.json();
    console.log('POST BODY:', postbody.id);
    expect(postbody.title).toBe('Playwright Phone');

    //PUT Request
    const putreq = await request.put('https://dummyjson.com/products/1', {
        data: { title: 'Updated Phone' }
    });
    expect(putreq.status()).toBe(200);
    const putbody = await putreq.json();
    console.log('PUT body:', putbody.id);
    expect(putbody.title).toBe('Updated Phone');

})

test('API Auth token', async ({ request }) => {

    const authres = await request.post('https://restful-booker.herokuapp.com/auth', {
        data: {
            username: 'admin', password: 'password123'
        }
    });
    expect(authres.status()).toBe(200);
    const { token } = await authres.json();
    console.log('Token : ', token);
})

