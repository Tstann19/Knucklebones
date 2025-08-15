import { Devvit, useWebView, useState, Post } from '@devvit/public-api';
import { postConfigNew } from '../server/core/post';
import type { GameDifficultyMessage } from '../shared/types/messages';

Devvit.configure({
  redis: true,
  redditAPI: true,
});

type MessageType =
  | { type: 'GAME_INIT'; data: {} }
  | { type: 'TUTORIAL_FINISH'; data?: {} }
  | { type: 'GAME_OVER_DATA'; data: LeaderboardEntry };

type LeaderboardEntry = {
  user: string;
  difficulty: 'easy' | 'medium' | 'hard';
  playerTotal: number;
  opponentTotal: number;
  result: 'win' | 'lose' | 'tie';
  time: string;
};


export const Preview: Devvit.BlockComponent<{ text?: string }> = ({ text = 'Loading...' }) => {
  return (
    <zstack width={'100%'} height={'100%'} alignment="center middle">
      <vstack width={'100%'} height={'100%'} alignment="center middle">
        <image
          url="loading.gif"
          description="Loading..."
          height={'140px'}
          width={'140px'}
          imageHeight={'240px'}
          imageWidth={'240px'}
        />
        <spacer size="small" />
        <text maxWidth={`80%`} size="large" weight="bold" alignment="center middle" wrap>
          {text}
        </text>
      </vstack>
    </zstack>
  );
};

Devvit.addCustomPostType({
  name: 'Knucklebones',
  height: 'tall',
  render: context => {

    const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
    const [showTutorial, setTutorial] = useState(false);
    const [showLeaderboard, setShowLeaderboard] = useState(false);
    const [leaderboardType, setLeaderboardType] = useState<'easy' | 'medium' | 'hard'>('easy');
    const [leaderboardEntries, setLeaderboardEntries] = useState<LeaderboardEntry[]>([]);
    const LEADERBOARD_KEY = 'knucklebones';
    const leaderboardFeatureEnabled = false; // Set to true to enable leaderboard feature

    //Async function to submit leaderboard entry to Redis
    async function submitLeaderboardEntry(context: any, entry: LeaderboardEntry) {
      console.log('Submitting entry:', entry);
      try {
        await context.redis.zRemRangeByRank(LEADERBOARD_KEY, 0, -11);
        await context.redis.zAdd(LEADERBOARD_KEY, {
          score: entry.playerTotal,
          member: JSON.stringify(entry),
        });
        console.log('Entry submitted:', entry);
      } catch (error) {
        console.error('Error submitting leaderboard entry:', error);
      }
      await fetchLeaderboardEntriesAndSet(context, entry);
    }

    async function fetchLeaderboardEntriesAndSet(context: any, entry: LeaderboardEntry) {
      const entries = await context.redis.zRange(LEADERBOARD_KEY, 0, -1, { by: JSON.stringify(entry.playerTotal), reverse: true });
      console.log('Fetched entries:', entries);
      setLeaderboardEntries(entries);
    }

    // Mount the webview for the game or tutorial
    const { mount, unmount } = useWebView({
      url: 'index.html',
      onMessage: async (message: MessageType, webView) => {
        if (message.type === 'GAME_INIT') {
          webView.postMessage({
            type: 'GAME_DIFFICULTY',
            data: { difficulty },
          } as GameDifficultyMessage);
          webView.postMessage({
            type: 'SHOW_TUTORIAL',
            data: { showTutorial },
          });
        }
        if (message.type === 'TUTORIAL_FINISH') {
          unmount();
        }
        if (message.type === 'GAME_OVER_DATA') {
          const user = await context.reddit.getCurrentUsername();
          const entry: LeaderboardEntry = { ...message.data, user: user ?? 'anon' };
          console.log('Game over data received!');
          await submitLeaderboardEntry(context, entry);
        }
      },
      onUnmount: () => {
        console.log('Web view closed');
      },
    });

    return (
      <blocks height="tall">
        {/* Leaderboard Overlay with tabs for each difficulty */}
        {showLeaderboard && leaderboardFeatureEnabled && (
          <vstack width="100%" height="100%" backgroundColor="#000" alignment="center middle" gap="large">
            <hstack gap="large" alignment="center middle">
              <text
                color={leaderboardType === 'easy' ? 'green' : '#FFF'}
                weight={leaderboardType === 'easy' ? 'bold' : 'regular'}
                onPress={() => setLeaderboardType('easy')}
              >Easy</text>
              <text
                color={leaderboardType === 'medium' ? '#FFD700' : '#FFF'}
                weight={leaderboardType === 'medium' ? 'bold' : 'regular'}
                onPress={() => setLeaderboardType('medium')}
              >Medium</text>
              <text
                color={leaderboardType === 'hard' ? 'red' : '#FFF'}
                weight={leaderboardType === 'hard' ? 'bold' : 'regular'}
                onPress={() => setLeaderboardType('hard')}
              >Hard</text>
            </hstack>
            <vstack alignment="center middle" gap="medium">
              {/* Leaderboard entries */}
              {leaderboardEntries
                .filter(entry => entry.difficulty === leaderboardType)
                .slice(0, 10)
                .map((entry, idx) => (
                  <hstack key={idx} gap="small" alignment="center middle">
                    <text color="#FFF" weight="bold">{idx + 1}.</text>
                    <text color="#FFF">User: {entry.user}</text>
                    <text color="#FFF">Score: {entry.playerTotal}</text>
                    <text color="#FFF">Opponent: {entry.opponentTotal}</text>
                    <text color="#FFF">Result: {entry.result}</text>
                    <text color="#FFF">{entry.time}</text>
                  </hstack>
                ))}
              <text
                size="large"
                color={leaderboardType === 'easy' ? 'green' : leaderboardType === 'medium' ? '#FFD700' : 'red'}
                alignment="center middle"
                onPress={() => setShowLeaderboard(false)}
              >Close</text>
            </vstack>
          </vstack>
        )}
        <vstack grow backgroundColor="#6D1A36">
          <spacer height="3%"/>
            <hstack gap="small" alignment="center middle">
              <vstack gap="small" alignment="center middle">
                {leaderboardFeatureEnabled && (
                  <vstack gap="small" alignment="center middle">
                    <image
                      url="Easy LB.png"
                      imageWidth={40}
                      imageHeight={40}
                      onPress={() => {
                        setLeaderboardType('easy');
                        setShowLeaderboard(true);
                      }}
                    />
                    <image
                      url="Medium LB.png"
                      imageWidth={40}
                      imageHeight={40}
                      onPress={() => {
                        setLeaderboardType('medium');
                        setShowLeaderboard(true);
                      }}
                    />
                    <image
                      url="Hard LB.png"
                      imageWidth={40}
                      imageHeight={40}
                      onPress={() => {
                        setLeaderboardType('hard');
                        setShowLeaderboard(true);
                      }}
                    />
                  </vstack>
                )}
              </vstack>
              <vstack alignment='center middle'>
                <image
                  url="Visual Title.png"
                  imageWidth={300}
                  imageHeight={200}
                />
              </vstack>
            </hstack>
          
          <hstack padding= "small" alignment="middle center" gap="medium">
            <vstack>
              <spacer height="10px"/>
              <image
                url= {difficulty === 'easy' ? 'ES (On).png' : 'ES.png'}
                imageWidth={70}
                imageHeight={70}
                resizeMode='fit'
                onPress={() => setDifficulty('easy')}
              />
            </vstack>
            <vstack>
              <spacer height="10px"/>
              <image
                url= {difficulty === 'medium' ? 'MS (On).png' : 'MS.png'}
                imageWidth={70}
                imageHeight={70}
                resizeMode='fit'
                onPress={() => setDifficulty('medium')}
              />
            </vstack>
            <vstack>
              <image
                url= {difficulty === 'hard' ? 'HS (On).png' : 'HS.png'}
                imageWidth={70}
                imageHeight={80}
                resizeMode='fit'
                onPress={() => setDifficulty('hard')}
              />
              {/* <spacer height="20px"/> */}
            </vstack>
          </hstack>
          
          <vstack alignment="center middle">
            <vstack padding="small">
              <hstack>
                <image
                  url="Play Game Button (On).png"
                  imageWidth={300}
                  imageHeight={80}
                  description="Play button"
                  onPress={() => {
                    setTutorial(false);
                    unmount(); // Unmount any previous webview (tutorial)
                    mount();    // Mount the game webview
                  }}
                />
                <spacer width="55px"/>
              </hstack>
            </vstack>
            <vstack alignment="center middle">
              <hstack>
                <spacer width="40px"/>
                <image
                  url="Tutorial Button (On).png"
                  imageWidth={300}
                  imageHeight={80}
                  description="Displays Tutorial"
                  onPress ={() => {
                    setTutorial(true);
                    unmount(); // Unmount any previous webview (game)
                    mount();   // Mount the tutorial webview
                  }}
                />
              </hstack>
            </vstack>
          </vstack>
          
        </vstack>
      </blocks>
    );
  },
});

// TODO: Remove this when defineConfig allows webhooks before post creation
Devvit.addMenuItem({
  // Please update as you work on your idea!
  label: 'Knucklebones Game',
  location: 'subreddit',
  forUserType: 'moderator',
  onPress: async (_event, context) => {
    const { reddit, ui } = context;

    let post: Post | undefined;
    try {
      const subreddit = await reddit.getCurrentSubreddit();
      post = await reddit.submitPost({
        // Title of the post. You'll want to update!
        title: 'Knucklebones',
        subredditName: subreddit.name,
        preview: <Preview />,
      });
      await postConfigNew({
        redis: context.redis,
        postId: post.id,
      });
      ui.showToast({ text: 'Created post!' });
      ui.navigateTo(post.url);
    } catch (error) {
      if (post) {
        await post.remove(false);
      }
      if (error instanceof Error) {
        ui.showToast({ text: `Error creating post: ${error.message}` });
      } else {
        ui.showToast({ text: 'Error creating post!' });
      }
    }
  },
});

export default Devvit;
