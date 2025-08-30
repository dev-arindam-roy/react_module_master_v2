import { redirect } from 'react-router-dom';
import RoutePath from '../constants/routePaths.json';

export const authToken = () => {
  const token = localStorage.getItem('access_token');
  if (!token) {
    return null;
  }
  return token;
};

export const ifAuthNotExist = () => {
  const token = authToken();
  if (!token) {
    return redirect(`${RoutePath.AUTH}/${RoutePath.LOGIN}`);
  }
  return token;
};

export const ifAuthExist = () => {
  const token = authToken();
  if (token) {
    return redirect(`${RoutePath.DASHBOARD}/${RoutePath.DASHBOARD_HOME}`);
  }
  return token;
};
