import events from '../../data/events.json';

export const getEvents = () => [...events];
export const getEventsForObject = id => events.filter(event => event.objectId === id);
export const latestStatus = id => getEventsForObject(id).at(-1)?.summary ?? null;
export const getUnreadCount = () => {
  let read = [];
  try { read = JSON.parse(localStorage.getItem('scp-read-events') || '[]'); } catch { read = []; }
  return events.filter(event => !read.includes(event.id)).length;
};
export const markEventsRead = () => localStorage.setItem('scp-read-events', JSON.stringify(events.map(event => event.id)));
