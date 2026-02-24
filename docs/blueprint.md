# **App Name**: YouTube Favorites Migrator

## Core Features:

- Authenticate Primary Account: Securely authenticate with the primary Google account to gain read access to the user's liked YouTube videos.
- Authenticate Secondary Account: Securely authenticate with the secondary Google account to gain write access (liking videos) for the transfer process.
- Retrieve Liked Videos: Fetch and display a paginated list of all liked videos from the authenticated primary YouTube account.
- Select Videos for Transfer: Allow users to view and select individual or multiple videos from their primary account's liked list to be transferred.
- Transfer Selected Videos: Add the selected videos as 'liked' to the secondary authenticated YouTube account using the YouTube Data API.
- Transfer Progress and Reporting: Provide real-time updates on the transfer process, including successes, failures, and skipped videos (e.g., already liked).
- AI Video Categorization Tool: Utilize a generative AI tool to suggest broad categories or themes for liked videos based on their title and description, assisting users in filtering and deciding which videos to transfer.

## Style Guidelines:

- Primary color: A deep, digital blue (#235DDB) to convey efficiency and clarity, fitting for a modern utility application.
- Background color: A very light, subtle blue-grey (#ECF0F3) providing a clean and spacious canvas for content.
- Accent color: A vibrant cyan-aqua (#2DBBE3) for interactive elements and highlights, offering a refreshing contrast.
- Headline and body font: 'Inter', a grotesque-style sans-serif for its modern, machined, and highly legible appearance across all text elements.
- Use clear, concise, and standard icons (e.g., Material Design style) that intuitively communicate actions and statuses, aligning with Google's ecosystem.
- A clean, card-based layout for displaying videos, featuring intuitive controls for selection and clear progress indicators during transfers, ensuring a streamlined user experience.
- Subtle and purposeful animations, such as smooth transitions for list loading and distinct visual feedback for button clicks and successful transfers.