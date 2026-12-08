import { authGuard } from "../utils/authGuard.js";
import { renderEditListing } from "../ui/renderEditListing.js";
import { setupEditListingEvents } from "../events/editListingEvents.js";
import { setupAddImageEvents } from "../events/createListingEvents.js";
import { setupHeader } from "../index.js";

authGuard();
setupHeader();

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

if (!id) {
    console.error("No listing ID provided in the URL.");
} else {
    await renderEditListing(id);
    setupAddImageEvents();
    setupEditListingEvents(id);
}