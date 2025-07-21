import { Devvit, useWebView, useState, Post } from '@devvit/public-api';
import { postConfigNew } from '../server/core/post';

Devvit.configure({
  redis: true,
  redditAPI: true,
});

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
  render: _context => {

    const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');

    const { mount } = useWebView({
      url: 'index.html', 
      onMessage: (message) => {
        console.log('Received from web view:', message);
      },
      onUnmount: () => {
        console.log('Web view closed');
      },
    });

    return (
      <blocks>
        <vstack grow backgroundColor="#6D1A36">
          <spacer height="5%"/>
          <vstack>
            <vstack alignment='center middle'>
              <image
                url="Visual Title.png"
                imageWidth={300}
                imageHeight={100}
              />
            </vstack>
          </vstack>
          
          <hstack padding= "small" alignment="center" gap="medium" height="65px">
            <vstack>
              <spacer height="5px"/>
              <image
                url= {difficulty === 'easy' ? 'Easy Skull DS (On).png' : 'Easy Skull DS.png'}
                imageWidth={50}
                imageHeight={50}
                onPress={() => setDifficulty('easy')}
              />
            </vstack>
            <vstack>
              <spacer height="5px"/>
              <image
                url= {difficulty === 'medium' ? 'Medium Skull DS (On).png' : 'Medium Skull DS.png'}
                imageWidth={50}
                imageHeight={50}
                onPress={() => setDifficulty('medium')}
              />
            </vstack>
            <image
              url= {difficulty === 'hard' ? 'Hard Skull DS (On).png' : 'Hard Skull DS.png'}
              imageWidth={50}
              imageHeight={50}
              onPress={() => setDifficulty('hard')}
            />
          </hstack>
            
          <hstack alignment="center middle" gap="medium">
            <text size="medium" color="white">Easy</text>
            <text size="medium" color="white">Medium</text>
            <text size="medium" color="white">Hard</text>
          </hstack>
          
          <vstack alignment="center middle">
            <vstack padding="small">
              <hstack>
                <image
                  url="Play Game Button (On).png"
                  imageWidth={300}
                  imageHeight={50}
                  description="Play button"
                  onPress={mount}
                />
                <spacer width="35px"/>
              </hstack>
            </vstack>
            <vstack alignment="center middle">
              <hstack>
                <spacer width="20px"/>
                <image
                  url="Tutorial Button (On).png"
                  imageWidth={300}
                  imageHeight={50}
                  description="Displays Tutorial"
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
