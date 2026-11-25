import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius } from '../theme';
import { Avatar, cardStyle } from '../components';
import { useUser, initialsOf } from '../UserContext';

const TYPES = ['Update', 'Milestone'];

const INITIAL_POSTS = [
  {
    id: '1',
    name: 'Clark Miguel',
    time: '12m ago',
    type: 'Milestone',
    body: 'Completed the mobile workspace layout! Keeping every screen consistent with soft cards and clear actions.',
    likes: 4,
    liked: false,
    comments: 1,
    shares: 3,
  },
  {
    id: '2',
    name: 'Arvin',
    time: '30m ago',
    type: 'Milestone',
    body: 'Easy to use and simple.',
    likes: 1,
    liked: false,
    comments: 1,
    shares: 1,
  },
];

function Chip({ label, style }) {
  return (
    <View style={[s.chip, style]}>
      <Text style={s.chipText}>{label}</Text>
    </View>
  );
}

function PostCard({ post, onLike }) {
  return (
    <View style={[cardStyle, s.post]}>
      <View style={s.postHead}>
        <Avatar initials={initialsOf(post.name).slice(0, 1)} size={43} />
        <View style={s.postWho}>
          <Text style={s.postName}>{post.name}</Text>
          <Text style={s.postTime}>{post.time}</Text>
        </View>
        <Chip label={post.type} />
      </View>
      <Text style={s.postBody}>{post.body}</Text>
      <View style={s.actions}>
        <Pressable style={s.action} onPress={onLike} hitSlop={8}>
          <Ionicons
            name={post.liked ? 'heart' : 'heart-outline'}
            size={26}
            color={post.liked ? colors.blue : '#000'}
          />
          <Text style={s.actionCount}>{post.likes}</Text>
        </Pressable>
        <View style={s.action}>
          <Ionicons name="chatbubble-outline" size={24} color="#000" />
          <Text style={s.actionCount}>{post.comments}</Text>
        </View>
        <View style={s.action}>
          <Ionicons name="arrow-redo-outline" size={26} color="#000" />
          <Text style={s.shareText}>Share ({post.shares})</Text>
        </View>
      </View>
    </View>
  );
}

export default function HomeScreen({ navigation }) {
  const { user } = useUser();
  const initials = initialsOf(user.name);
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [draft, setDraft] = useState('');
  const [type, setType] = useState('Update');

  const publish = () => {
    if (!draft.trim()) return;
    setPosts((currentPosts) => [
      {
        id: String(Date.now()),
        name: user.name,
        time: 'Just now',
        type,
        body: draft.trim(),
        likes: 0,
        liked: false,
        comments: 0,
        shares: 0,
      },
      ...currentPosts,
    ]);
    setDraft('');
  };

  const toggleLike = (id) =>
    setPosts((currentPosts) =>
      currentPosts.map((post) =>
        post.id === id
          ? {
              ...post,
              liked: !post.liked,
              likes: post.likes + (post.liked ? -1 : 1),
            }
          : post,
      ),
    );

  return (
    <SafeAreaView style={s.screen}>
      <View style={s.fixedContent}>
        <View style={s.header}>
          <View>
            <Text style={s.welcome}>Welcome back,</Text>
            <Text style={s.name}>{user.name.split(' ')[0]}</Text>
          </View>
          <Avatar
            initials={initials.slice(0, 1)}
            onPress={() => navigation.navigate('Profile')}
          />
        </View>

        <View style={s.hero}>
          <View style={s.heroPill}>
            <Text style={s.heroPillText}>HOME DASHBOARD</Text>
          </View>
          <Text style={s.heroTitle}>Everything is ready for you today</Text>
          <Text style={s.heroSub}>
            Manage your profile or return to login anytime.
          </Text>
        </View>
      </View>

      <ScrollView
        style={s.scrollArea}
        contentContainerStyle={s.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[cardStyle, s.compose]}>
          <View style={s.composeHead}>
            <Text style={s.sectionLabel}>SHARE AN UPDATE</Text>
            <Chip label={type} />
          </View>
          <TextInput
            value={draft}
            onChangeText={setDraft}
            placeholder="Post a note, milestone, or thought..."
            placeholderTextColor={colors.label}
            style={s.composeInput}
          />
          <View style={s.composeFoot}>
            {TYPES.map((postType) => (
              <Pressable
                key={postType}
                onPress={() => setType(postType)}
                style={{ marginRight: 22 }}
              >
                <Text
                  style={[
                    s.typeText,
                    type === postType && { color: colors.blue },
                  ]}
                >
                  {postType}
                </Text>
              </Pressable>
            ))}
            <Pressable onPress={publish} style={s.postBtn}>
              <Text style={s.postBtnText}>POST</Text>
            </Pressable>
          </View>
        </View>

        <View style={s.feedHead}>
          <Text style={s.sectionLabel}>RECENT ACTIVITY</Text>
          <Text style={s.sectionLabel}>({posts.length})</Text>
        </View>
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onLike={() => toggleLike(post.id)}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  fixedContent: { paddingHorizontal: 23, paddingTop: 16 },
  scrollArea: { flex: 1 },
  scrollContent: { paddingHorizontal: 23, paddingBottom: 32 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 5,
  },
  welcome: { fontSize: 20, fontWeight: '700', color: colors.label },
  name: { fontSize: 28, fontWeight: '700', color: '#000' },
  hero: {
    backgroundColor: colors.navy,
    borderRadius: radius.card,
    padding: 14,
    marginTop: 14,
    height: 145,
  },
  heroPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(243,243,243,0.65)',
    borderRadius: 29,
    height: 29,
    paddingHorizontal: 18,
    justifyContent: 'center',
  },
  heroPillText: { color: '#fff', fontSize: 14, fontWeight: '600' },
  heroTitle: { color: '#fff', fontSize: 19, fontWeight: '900', marginTop: 20 },
  heroSub: { color: '#fff', fontSize: 14, fontWeight: '500', marginTop: 6 },
  compose: { marginTop: 13, padding: 14 },
  composeHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionLabel: { fontSize: 14, fontWeight: '700', color: colors.label },
  composeInput: {
    marginTop: 12,
    height: 57,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.87)',
    backgroundColor: colors.cardFill,
    paddingHorizontal: 20,
    fontSize: 15,
    fontWeight: '700',
    color: '#000',
  },
  composeFoot: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
    paddingHorizontal: 9,
  },
  typeText: { fontSize: 15, fontWeight: '700', color: colors.body },
  postBtn: {
    marginLeft: 'auto',
    backgroundColor: colors.navy,
    borderWidth: 1,
    borderColor: colors.blue,
    borderRadius: 29,
    height: 27,
    width: 73,
    alignItems: 'center',
    justifyContent: 'center',
  },
  postBtnText: { color: '#f5f5f5', fontSize: 12, fontWeight: '700' },
  feedHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    marginBottom: 8,
  },
  post: { padding: 16, marginBottom: 8 },
  postHead: { flexDirection: 'row', alignItems: 'center' },
  postWho: { marginLeft: 10, flex: 1 },
  postName: { fontSize: 15, fontWeight: '700', color: '#000' },
  postTime: { fontSize: 10, color: colors.body },
  postBody: { fontSize: 12, color: colors.body, marginTop: 10, lineHeight: 17 },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
    paddingHorizontal: 10,
  },
  action: { flexDirection: 'row', alignItems: 'center' },
  actionCount: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.body,
    marginLeft: 6,
  },
  shareText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.body,
    marginLeft: 6,
  },
  chip: {
    backgroundColor: colors.chip,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    borderRadius: 29,
    height: 21,
    paddingHorizontal: 12,
    justifyContent: 'center',
  },
  chipText: { color: colors.blue, fontSize: 12, fontWeight: '700' },
});
