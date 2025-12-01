import { API_BASE_URL, API_KEY } from '../data';
import type { VideoItem, VideoApiResponse, ChannelApiResponse, CommentItem } from '../data';

const cache = new Map<string, Promise<any>>();

const fetchWithCache = <T>(url: string): Promise<T> => {
    if (!cache.has(url)) {
        const promise = fetch(url)
            .then(async (response) => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const result = await response.json();
                return result.items || [];
            })
            .catch((err) => {
                cache.delete(url);
                throw err;
            });
        cache.set(url, promise);
    }
    return cache.get(url)!;
};

export const fetchVideos = (category: number): Promise<VideoItem[]> => {
    const url = `${API_BASE_URL}/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=US&videoCategoryId=${category}&key=${API_KEY}`;
    return fetchWithCache<VideoItem[]>(url);
};

export const fetchVideoDetails = (videoId: string): Promise<VideoApiResponse[]> => {
    const url = `${API_BASE_URL}/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${videoId}&key=${API_KEY}`;
    return fetchWithCache<VideoApiResponse[]>(url);
};

export const fetchChannelDetails = (channelId: string): Promise<ChannelApiResponse[]> => {
    const url = `${API_BASE_URL}/channels?part=snippet%2CcontentDetails%2Cstatistics&id=${channelId}&key=${API_KEY}`;
    return fetchWithCache<ChannelApiResponse[]>(url);
};

export const fetchComments = (videoId: string): Promise<CommentItem[]> => {
    const url = `${API_BASE_URL}/commentThreads?part=snippet%2Creplies&maxResults=50&videoId=${videoId}&key=${API_KEY}`;
    return fetchWithCache<CommentItem[]>(url);
};

export const fetchRecommendedVideos = (categoryId: string): Promise<VideoItem[]> => {
    const url = `${API_BASE_URL}/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=US&videoCategoryId=${categoryId}&maxResults=50&key=${API_KEY}`;
    return fetchWithCache<VideoItem[]>(url);
};
