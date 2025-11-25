export const transformPath = <T, K extends keyof T>(obj: T, key: K, path: string): void => {
  if (obj[key] && typeof obj[key] === 'string') {
    let newPath = path;
    if (newPath.startsWith('/')) newPath = newPath.slice(1);
    if (newPath.endsWith('/')) newPath = newPath.slice(0, -1);
    obj[key] = `/${newPath}/${obj[key]}` as any;
  }
};
