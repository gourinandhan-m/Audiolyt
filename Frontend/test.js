async function sendStringToFlask(inputString) {
    try {
        // Send POST request to the Flask endpoint
        const response = await fetch('http://localhost:5000/echo', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                input_string: inputString
            })
        });

        // Check if the response is successful
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        // Parse the JSON response
        const data = await response.json();

        // Return the result
        return data.result;
    } catch (error) {
        // Handle any errors that occur during the request
        console.error('Error:', error);
        throw error;
    }
}

// Example usage
async function demonstrateEcho() {
    try {
        const result = await sendStringToFlask('Hello from JavaScript!');
        console.log('Received response:', result);
    } catch (error) {
        console.error('Failed to send string:', error);
    }
}
demonstrateEcho()