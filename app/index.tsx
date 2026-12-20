import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useRouter, type Href } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import { MerkatoLogo } from '@/src/components/ui';
import { hasCompletedOnboarding } from '@/src/services/onboardingPersistence';
import { useAuthStore } from '@/src/stores/useAuthStore';
import { useTermsStore } from '@/src/stores/useTermsStore';
import { resolveEntryDestination } from '@/src/legal/terms';

const launchVideo = require('@/assets/brand-refresh/NEW-launch-screen.mp4');
type EntryRoute = ReturnType<typeof resolveEntryDestination>;

export default function Entry() {
  const router = useRouter();
  const [videoFinished, setVideoFinished] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [destination, setDestination] = useState<EntryRoute | null>(null);
  const playerStarted = useRef(false);
  const hasNavigated = useRef(false);
  const player = useVideoPlayer(launchVideo, (videoPlayer) => {
    videoPlayer.loop = false;
    videoPlayer.muted = true;
  });

  useEffect(() => {
    let active = true;
    const finishVideo = () => {
      if (active) setVideoFinished(true);
    };
    const finishSubscription = player.addListener('playToEnd', finishVideo);
    const statusSubscription = player.addListener('statusChange', ({ status, error }) => {
      if (error || status === 'error') {
        finishVideo();
        return;
      }
      if (status === 'readyToPlay') {
        setVideoReady(true);
        if (!playerStarted.current) {
          playerStarted.current = true;
          player.play();
        }
      }
    });
    if (player.status === 'readyToPlay') {
      setVideoReady(true);
      playerStarted.current = true;
      player.play();
    }
    const videoFallback = setTimeout(finishVideo, 16_000);
    const resolve = (onboardingComplete: boolean) => resolveEntryDestination({
      acceptedVersion: useTermsStore.getState().acceptedVersion,
      authenticated: useAuthStore.getState().isAuthenticated, onboardingComplete,
    });
    const routeFallback = setTimeout(() => {
      if (active) setDestination((current) => current ?? resolve(false));
    }, 20_000);

    void hasCompletedOnboarding()
      .then((completed) => {
        if (active) {
          setDestination(resolve(completed));
        }
      })
      .catch(() => {
        if (active) setDestination(resolve(false));
      });

    return () => {
      active = false;
      clearTimeout(videoFallback);
      clearTimeout(routeFallback);
      finishSubscription.remove();
      statusSubscription.remove();
    };
  }, [player]);

  useEffect(() => {
    if (!videoFinished || !destination || hasNavigated.current) return;
    hasNavigated.current = true;
    // The generated route declarations may lag the new terms route until Expo starts.
    router.replace(destination as Href);
  }, [destination, router, videoFinished]);

  return (
    <View style={styles.page}>
      <VideoView
        player={player}
        style={styles.video}
        contentFit="contain"
        nativeControls={false}
        allowsPictureInPicture={false}
      />
      {!videoReady ? (
        <View style={styles.fallback} pointerEvents="none">
          <MerkatoLogo size={220} rounded={false} showBorder={false} />
          <ActivityIndicator color="#EAB308" style={styles.spinner} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#FFFFFF' },
  video: { ...StyleSheet.absoluteFill },
  fallback: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  spinner: { marginTop: 22 },
});
