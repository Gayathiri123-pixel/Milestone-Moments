document.getElementById('rsvp-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const attending = document.querySelector('input[name="attending"]:checked').value;
    const guests = document.getElementById('guests').value;
    const comments = document.getElementById('comments').value;

    console.log('RSVP Submission:');
    console.log(`Name: ${name}`);
    console.log(`Email: ${email}`);
    console.log(`Attending: ${attending}`);
    console.log(`Guests: ${guests}`);
    console.log(`Comments: ${comments}`);

    alert('Thank you for your RSVP!');
});