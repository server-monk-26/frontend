import { useDispatch } from 'react-redux';
import { nanoid } from '@reduxjs/toolkit';
import { addToast } from '../app/uiSlice';

export const useToast = () => {
  const dispatch = useDispatch();
  return {
    success: (message) => dispatch(addToast({ id: nanoid(), type: 'success', message })),
    error:   (message) => dispatch(addToast({ id: nanoid(), type: 'error',   message })),
    info:    (message) => dispatch(addToast({ id: nanoid(), type: 'info',    message })),
    warning: (message) => dispatch(addToast({ id: nanoid(), type: 'warning', message })),
  };
};
