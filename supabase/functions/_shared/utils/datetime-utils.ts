import { InvalidDatetimeError } from "../errors/invalid-datetime-error.ts";

export class DatetimeUtils {

    public parseDatetime(
        datetime: string,
        errorMessage: string = "",
        propertyName: string = "",
        filename: string = "",
        lineNumber: number = 0
    ): Date {
        const parsedDatetime = new Date(datetime);
        if (parsedDatetime.toString() == "Invalid Date") {
            throw new InvalidDatetimeError(
                errorMessage,
                `Attempted to parse ${propertyName} and got Invalid Date`,
                filename,
                lineNumber,
            )
        }
        return parsedDatetime;
    }

}