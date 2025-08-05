async function fetchChatPage(page: number): Promise<any> {
    const url = `https://qa.corider.in/assignment/chat?page=${page}`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Fetch error:', error);
        throw error;
    }
}

export { fetchChatPage };