export enum UserAction {
  Created = 'Created',
  Updated = 'Updated',
  Deleted = 'Deleted'
}

export interface LinkActivity {
  userAction: UserAction;
  performedAt: Date;
}
