export const getRouterUrl = async () => {
  const response = await fetch('/config.json');
  if (!response.ok) {
    throw new Error(`Failed to fetch config: ${response.status}`);
  }
  const config = await response.json();
  return config.router_url;
};
 export const getDburl = async () => {
  const response = await fetch('/config.json');
  if (!response.ok) {
    throw new Error(`Failed to fetch config: ${response.status}`);
  }
  const config = await response.json();
  return config.db_url;
};
 export const getClickurl = async () => {
  const response = await fetch('/config.json');
  if (!response.ok) {
    throw new Error(`Failed to fetch config: ${response.status}`);
  }
  const config = await response.json();
  return config.Clickhouseurl;
};

 