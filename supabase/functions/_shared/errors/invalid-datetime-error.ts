export class InvalidDatetimeError extends Error {

    constructor(message: string, details: string, filename: string, lineNumber: number) {
        super(message, {
            cause: {
                details: details,
                filename: filename,
                lineNumber: lineNumber,
            }
        });
    }

}