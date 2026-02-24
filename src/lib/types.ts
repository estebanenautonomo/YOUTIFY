export type YouTubeVideo = {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  channelTitle: string;
  publishedAt: string;
};

export type GoogleAccount = {
  name: string;
  email: string;
  avatarUrl:string;
};

export type TransferStatus = 'pending' | 'success' | 'skipped' | 'failed';

export type TransferResult = {
  video: YouTubeVideo;
  status: TransferStatus;
  reason?: string;
};
