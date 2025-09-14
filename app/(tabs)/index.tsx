import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Header from '@/components/Header';
import { NewsDataType } from '@/types';
import BreakingNews from '@/components/BreakingNews';
import { mockNews } from '@/constants/mockNews';

type Props = {};

const Page = (props: Props) => {
  const { top: safeTop } = useSafeAreaInsets();
  const [breakingNews, setBreakingNews] = useState<NewsDataType[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API delay
    setTimeout(() => {
      setBreakingNews(mockNews);
      setIsLoading(false);
    }, 1000);
  }, []);

  return (
    <View style={[styles.container, { paddingTop: safeTop }]}>
      <Header />
      {isLoading ? (
        <ActivityIndicator size="large" />
      ) : (
        <BreakingNews newsList={breakingNews} />
      )}
    </View>
  );
};

export default Page;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
