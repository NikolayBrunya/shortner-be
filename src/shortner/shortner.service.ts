export const getShortUrl = async (originalUrl: string) => {

    /*
    const responce = await fetch(process.env.SHORTNER_API_URL as string, {
        method: 'POST',
        headers: {
            'Accept': 'application/json',
            'Content-Type' : 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({url: originalUrl}),
    })
*/
    const response = await fetch(process.env.SHORTNER_API_URL as string, {
        method: 'POST',
        headers: {
                'Content-Type': 'application/json',
            },
        body: JSON.stringify({
            url: originalUrl
        }),
    })


    if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

    const { urlEncurtada } = await response.json();

    return urlEncurtada;

}