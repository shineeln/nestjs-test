import { BoardStatus } from "../boards.model";

export class BoardStatusValidationPipe {
  readonly allowedStatuses = [BoardStatus.PUBLIC, BoardStatus.PRIVATE];
    transform(value: any) {
        value = value.toUpperCase();
        if (!this.isStatusValid(value)) {
            throw new Error(`"${value}" is an invalid status`);
        }
        return value;
    }

    private isStatusValid(status: any) {
        const idx = this.allowedStatuses.indexOf(status);
        return idx !== -1;
    }
}