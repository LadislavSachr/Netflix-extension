// search through DOM for title of the tile
function getTitle()
{
    const element = document.querySelector(".about-header");
    // since Netflix can change their structure any time you will have to be checking for these values
    const title = element.children[0].innerText.replace("About ","");
    if(title)
    {
        return title;
    }
    return false;
}

// creates desired element
function createRatingsElement(ratings)
{
    const element = document.querySelector(".previewModal--detailsMetadata-info");
    const ratingsDiv = document.createElement("div");

    // for each key in ratings we create ratingBlock and append it if valid
    for (const rating in ratings)
    {
        const block = createRatingBlock(rating, ratings[rating]);
        if(block) // checking if it's valid element
        {
            ratingsDiv.appendChild(block);
        }
    }

    // styling main element
    Object.assign(ratingsDiv.style, ratingsDivStyle);

    // inserting our element at the top of the element
    element.insertBefore(ratingsDiv, element.firstChild);
}

// listens for message from background
chrome.runtime.onMessage.addListener((message, sender, sendResponse)=>{

    // if we receive message "fetchTitle" we call getTitle function and send back response
    if(message.type==="fetchTitle")
    {
        const title = getTitle();
        sendResponse(title);
    }

    // if we receive message "changeDOM" we call createRatingsElement
    if(message.type==="changeDOM")
    {
        createRatingsElement(message.data);
    }
})