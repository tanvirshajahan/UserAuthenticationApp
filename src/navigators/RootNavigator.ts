import { createNavigationContainerRef } from '@react-navigation/native';

export const navigationRef = createNavigationContainerRef();

export function navigate(name: any, params?: any) {
  if (navigationRef.isReady()) {
    navigationRef.navigate(name, params);
  }
}

export function reset(routes: any[]) {
  if (navigationRef.isReady()) {
    navigationRef.reset({ index: 0, routes });
  }
}
