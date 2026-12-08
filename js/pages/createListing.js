import { authGuard } from "../utils/authGuard.js";
import { setupAddImageEvents } from "../events/createListingEvents.js";
import { createListingEvents } from "../events/createListingEvents.js";
import { setupHeader } from "../index.js";

authGuard();
setupHeader();
setupAddImageEvents();
createListingEvents();