interface NotificationState {
  message: string | null;
}

type NotificationAction =
  | { type: "SHOW_NOTIFICATION"; payload: string }
  | { type: "CLEAR_NOTIFICATION" };

const initialState: NotificationState = {
  message: null,
};

export function notificationReducer(
  state: NotificationState = initialState,
  action: NotificationAction
): NotificationState {
  switch (action.type) {
    case "SHOW_NOTIFICATION":
      return { message: action.payload };
    case "CLEAR_NOTIFICATION":
      return { message: null };
    default:
      return state;
  }
}
