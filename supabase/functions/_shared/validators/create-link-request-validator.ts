import { ValidationError } from "../errors/validation-error.ts";
import { CreateLink } from "../models/create-link.ts";
import { LinkDataService } from "../data-services/link-data-service.ts";
import { Validator } from "./validator.ts";

export class CreateLinkValidator implements Validator<CreateLink>{

    private linkDataService: LinkDataService;

    constructor(linkDataService: LinkDataService) {
        this.linkDataService = linkDataService;
    }

    public async validate(createLink: CreateLink): Promise<boolean> {
        if (
            createLink.user == null ||
            createLink.spaceName == null ||
            createLink.landingLink == null ||
            createLink.linkTitle == null ||
            createLink.redirectLink == null ||
            createLink.assets.length == 0
        ) {
            throw new ValidationError("Request does not conform to schema CreateLink");
        }  

        const spaceOwnerUserId = await this.linkDataService.getSpaceOwner(
            createLink.spaceName
        );

        if (createLink.user.id !== spaceOwnerUserId) {
            throw new ValidationError("User is not permitted to modify links in the aforementioned space");
        }

        return true;
    }

}