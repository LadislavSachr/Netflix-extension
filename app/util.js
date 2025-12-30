function createRatingBlock(company, value)
{
    // checking for the right input
    if(company!="imdb" && company!="rt") 
    {
        return false;
    }

    // create all needed elements
    const div = document.createElement("div");
    const img = document.createElement("img");
    const text = document.createElement("div");

    // filling in values and implementing styling
    text.textContent = value;
    img.src = chrome.runtime.getURL(`icons/${company}.png`);
    if(company==="imdb")
    {
        Object.assign(img.style, imdbImgStyle)
    }
    else
    {
        Object.assign(img.style, RTImgStyle)
    }
    Object.assign(div.style, ratingBlockStyle);

    // putting our rating block together
    div.appendChild(img);
    div.appendChild(text);

    return div;
}

// styling for each rating block
const ratingBlockStyle = {
    display: "flex",
    alignItems: "center"
}

// styling for rotten tomatoes img
const RTImgStyle = {
    width: "24px",
    height: "24px",
    marginRight: "5px"
}

// styling for imdb img
const imdbImgStyle = {
    width: "36px",
    height: "36px",
    marginRight: "5px"
}

// styling for the whole new element
const ratingsDivStyle = {
    backgroundColor: "black",
    borderRadius: "15px",
    display: "flex",
    justifyContent: "space-evenly",
    padding: "0px 10px",
    width: "200px",
    marginBottom: "5px",
}