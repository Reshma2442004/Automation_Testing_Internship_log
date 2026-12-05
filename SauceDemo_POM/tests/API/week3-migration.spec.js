
const { test, expect } = require('@playwright/test');

//GET
test('GET - Check all bookings', async ({ request }) => {

    // Send GET request
    const response = await request.get('/booking');

    // Check status code
    expect(response.status()).toBe(200);

    // Convert response into JSON
    const responseBody = await response.json();

    // Check response is an array
    expect(Array.isArray(responseBody)).toBe(true);

    console.log('Status Code:', response.status());
    console.log('Booking Details:', responseBody);

});





//POST 
test('POST - Create a new booking', async ({ request }) => {

    // Step 1: Prepare booking data
    const bookingData = {

        firstname: 'Reshma',
        lastname: 'Gade',
        totalprice: 2500,
        depositpaid: true,

        bookingdates: {
            checkin: '2026-12-01',
            checkout: '2026-12-05'
        },

        additionalneeds: 'Breakfast'

    };

    // Step 2: Send POST request
    const response = await request.post('/booking', {

        data: bookingData

    });

    // Step 3: Check status code
    expect(response.status()).toBe(200);

    // Step 4: Convert response into JSON
    const responseBody = await response.json();

    // Step 5: Print response
    console.log('Created Booking:', responseBody);

    // Step 6: Validate booking ID
    expect(responseBody).toHaveProperty('bookingid');

    // Step 7: Validate booking details
    expect(responseBody.booking).toMatchObject(bookingData);


    // Step 8: Capture booking ID dynamically
    const bookingId = responseBody.bookingid;

    console.log('Booking ID:', bookingId);

    // Step 9: Send GET request using booking ID
    const getResponse = await request.get(`/booking/${bookingId}`);

    // Step 10: Validate GET status
    expect(getResponse.status()).toBe(200);

    // Step 11: Convert GET response into JSON
    const getResponseBody = await getResponse.json();

    console.log('Retrieved Booking:', getResponseBody);

    // Step 12: Validate retrieved details
    expect(getResponseBody.firstname).toBe('Reshma');

    expect(getResponseBody.lastname).toBe('Gade');

    expect(getResponseBody.totalprice).toBe(2500);


});

test('POST - Generate Authentication Token', async ({ request }) => {

    // Step 1: Send login credentials
    const response = await request.post('/auth', {

        data: {
            username: 'admin',
            password: 'password123'
        }

    });

    // Step 2: Validate status code
    expect(response.status()).toBe(200);

    // Step 3: Convert response into JSON
    const responseBody = await response.json();

    // Step 4: Extract token
    const token = responseBody.token;

    // Step 5: Validate token
    expect(typeof token).toBe('string');

    expect(token.length).toBeGreaterThan(0);

    console.log('Authentication Token:', token);

});
