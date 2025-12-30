const OMDB_API_KEY = "" // CHANGE THIS TO YOUR OWN API KEY

const netflix = "netflix.com"
const tile = "jbv="
let extensionEnabled;

// runs when background is loaded and sets our control variable
chrome.storage.local.get("enabled", ({ enabled }) => {
    extensionEnabled = enabled;
});

// helper function to format ratings that API responded with
function formatRatings(ratings)
{
    console.log(ratings);
    const formated = {}
    for (const rating in ratings)
    {
        if(ratings[rating]["Source"]==="Internet Movie Database")
        {
            formated["imdb"] = ratings[rating]["Value"];
        }
        if(ratings[rating]["Source"]==="Rotten Tomatoes")
        {
            formated["rt"] = ratings[rating]["Value"];
        }
    }
    return formated;
}

// fetch information about movie/tv show from OMDB API
async function fetchRating(title)
{
    // sanitize text before using it in API
    const fetchReady = title
        .replace(/[^a-zA-Z0-9 ]/g, "")
        .trim();

    // calling API
    const response = await fetch(`http://www.omdbapi.com/?apikey=${OMDB_API_KEY}&t=${encodeURIComponent(fetchReady)}`);

    // if valid response we continue or return false
    if(response)
    {
        const json = await response.json()

        // json.Ratings checks if this key even exists
        // if it doesn't then OMDB most likely didn't find a movie
        // there's a possibility of OMDB finding movie [without ratings] but it still sends Ratings with empty array
        // that's why we are checking if Ratings.length is 0
        if(json.Ratings && json.Ratings.length != 0)
        {
            return formatRatings(json.Ratings);
        }
    }
    return false;
}

// listener of URL changes
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab ) => {
    // checks if extension is on or off
    // &&
    // waiting for the complete status (otherwise we would be checking the same URL 4/6 times)
    if(extensionEnabled && changeInfo.status === "complete")
    {
        const { url } = tab;

        // checking URL changes for desired state of netflix.com/...jbv=
        if(url.includes(netflix) && url.includes(tile))
        {
            // sending a message to content script to fetch title from DOM
            chrome.tabs.sendMessage(tabId,{type: "fetchTitle"},async (response)=>{

                // fetching data
                const ratings = await fetchRating(response);
                if(ratings)
                {
                    // if we get data we send message to content script to make desired changes to DOM
                    chrome.tabs.sendMessage(tabId,{type: "changeDOM", data: ratings});
                }
            })
        }
    }
})

// on install sets a variable inside local storage that controls if extension runs
// by default extension will be ON
chrome.runtime.onInstalled.addListener((details) => {
    if(details.reason === "install")
    {
        chrome.storage.local.set({ enabled: true });
    }
})

// storage listener changing our local control variable
chrome.storage.onChanged.addListener((changes, namespace) => {
    extensionEnabled = changes["enabled"].newValue;
})