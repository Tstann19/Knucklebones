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
        <vstack grow backgroundColor="#32021F">
          <spacer height="7.5%"/>
          <vstack padding="small">
            <vstack alignment='center middle'>
              <image
                url="Knuckle Bones.png"
                imageWidth={200}
                imageHeight={50}
              />
            </vstack>
          </vstack>
          
          <hstack height="20%" alignment="center" gap="medium">
            <image
              url= {difficulty === 'easy' ? 'Tapped Easy Skull.png' : 'Easy Skull.png'}
              imageWidth={50}
              imageHeight={80}
              resizeMode="fit"
              onPress={() => setDifficulty('easy')}
            />
            <image
              url= {difficulty === 'medium' ? 'Tapped Medium Skull.png' : 'Medium Skull.png'}
              imageWidth={50}
              imageHeight={80}
              resizeMode="fit"
              onPress={() => setDifficulty('medium')}
            />
            <image
              url= {difficulty === 'hard' ? 'Tapped Hard Skull.png' : 'Hard Skull Grey (1).png'}
              imageWidth={50}
              imageHeight={67}
              resizeMode="fit"
              onPress={() => setDifficulty('hard')}
            />
          </hstack>
            
          <hstack alignment="center middle" gap="large" padding="small">
            <text size="medium" color="white">Easy</text>
            <text size="medium" color="white">Medium</text>
            <text size="medium" color="white">Hard</text>
          </hstack>
          
            <vstack alignment="center middle">
            <image
              url="Bone - Play Game.png"
              imageWidth={150}
              imageHeight={50}
              description="Generative artwork: Fuzzy Fingers"
              onPress={mount}
            />
          </vstack>
          <vstack padding="small" alignment="center middle">
            <image
              url="Bone - Tutorial (1).png"
              imageWidth={150}
              imageHeight={50}
              description="Generative artwork: Fuzzy Fingers"
            />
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
