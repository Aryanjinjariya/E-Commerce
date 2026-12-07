import { REMOVE_ALERT, SET_ALERT } from './type'
export const setAlert =
	(msg, alertType, timeout = 5000) =>
	dispatch => {
		const id = Math.random().toString(36).substring(7)
		dispatch({
			type: SET_ALERT,
			payload: { msg, alertType, id }
		})

		setTimeout(() => dispatch({ type: REMOVE_ALERT, payload: id }), timeout)
	}
