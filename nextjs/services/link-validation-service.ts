export class LinkValidationService {
  public static readonly URL_REGEX =
    /^(http:\/\/|https:\/\/)?((www\.)|([A-Za-z0-9\-]+\.)*)?[A-Za-z0-9\-]+\.[A-Za-z0-9]+(\/[@A-Za-z0-9\-_.]*)*(\/)?(\?([a-zA-Z0-9\-._]*=[a-zA-Z0-9\-._%]*(\&[a-zA-Z0-9\-._]*=[a-zA-Z0-9\-._%]*)*)?)?(#[A-Za-z\-]*)?$/g;

  public constructor() {}

  public validateLink(link: string): boolean {
    return link.match(LinkValidationService.URL_REGEX) !== null;
  }
}
