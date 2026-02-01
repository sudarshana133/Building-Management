import { DocuSignReturnParams, DocuSignSigningEvent } from "@/api/docusign/types";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useCallback, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";
import { WebView, WebViewNavigation } from "react-native-webview";

interface DocuSignWebViewProps {
  signingUrl: string;
  returnUrl: string;
  onSigningComplete: (event: DocuSignSigningEvent) => void;
  onError?: (error: string) => void;
  onCancel?: () => void;
}

const DocuSignWebView: React.FC<DocuSignWebViewProps> = ({
  signingUrl,
  returnUrl,
  onSigningComplete,
  onError,
  onCancel,
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const parseReturnUrl = useCallback(
    (url: string): DocuSignReturnParams | null => {
      try {
        // Check if this is our return URL
        if (!url.startsWith(returnUrl)) {
          return null;
        }

        const urlObj = new URL(url);
        const event = urlObj.searchParams.get("event") as DocuSignSigningEvent;
        const envelopeId = urlObj.searchParams.get("envelopeId") || undefined;

        if (event) {
          return { event, envelopeId };
        }

        return null;
      } catch (e) {
        return null;
      }
    },
    [returnUrl]
  );

  const handleNavigationStateChange = useCallback(
    (navState: WebViewNavigation) => {
      const returnParams = parseReturnUrl(navState.url);

      if (returnParams) {
        onSigningComplete(returnParams.event);
      }
    },
    [parseReturnUrl, onSigningComplete]
  );

  const handleShouldStartLoadWithRequest = useCallback(
    (request: { url: string }) => {
      const returnParams = parseReturnUrl(request.url);

      if (returnParams) {
        onSigningComplete(returnParams.event);
        return false; // Prevent navigation
      }

      return true;
    },
    [parseReturnUrl, onSigningComplete]
  );

  const handleError = useCallback(
    (syntheticEvent: { nativeEvent: { description: string } }) => {
      const { description } = syntheticEvent.nativeEvent;
      setError(description);
      setIsLoading(false);
      onError?.(description);
    },
    [onError]
  );

  const handleLoadEnd = useCallback(() => {
    setIsLoading(false);
  }, []);

  const handleRetry = useCallback(() => {
    setError(null);
    setIsLoading(true);
  }, []);

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <MaterialCommunityIcons
          name="alert-circle-outline"
          size={moderateScale(64)}
          color="#EF4444"
        />
        <Text style={styles.errorTitle}>Failed to Load</Text>
        <Text style={styles.errorDescription}>
          There was a problem loading the signing page. Please try again.
        </Text>
        <View style={styles.errorActions}>
          <TouchableOpacity style={styles.retryButton} onPress={handleRetry}>
            <Text style={styles.retryButtonText}>Try Again</Text>
          </TouchableOpacity>
          {onCancel && (
            <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {isLoading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#2F61D5" />
          <Text style={styles.loadingText}>Loading DocuSign...</Text>
        </View>
      )}

      <WebView
        source={{ uri: signingUrl }}
        style={styles.webview}
        onNavigationStateChange={handleNavigationStateChange}
        onShouldStartLoadWithRequest={handleShouldStartLoadWithRequest}
        onError={handleError}
        onLoadEnd={handleLoadEnd}
        startInLoadingState={false}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        sharedCookiesEnabled={true}
        thirdPartyCookiesEnabled={true}
        allowsInlineMediaPlayback={true}
        mediaPlaybackRequiresUserAction={false}
        scalesPageToFit={true}
        mixedContentMode="always"
        originWhitelist={["*"]}
        userAgent="Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.0 Mobile/15E148 Safari/604.1"
      />

      {/* Close Button */}
      {onCancel && (
        <TouchableOpacity
          style={styles.closeButton}
          onPress={onCancel}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <MaterialCommunityIcons
            name="close"
            size={moderateScale(24)}
            color="#FFFFFF"
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default DocuSignWebView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  webview: {
    flex: 1,
  },
  loadingOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
  loadingText: {
    marginTop: verticalScale(16),
    fontSize: moderateScale(16),
    color: "#6B7280",
  },
  closeButton: {
    position: "absolute",
    top: verticalScale(50),
    right: scale(16),
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(20),
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 20,
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: scale(24),
    backgroundColor: "#FFFFFF",
  },
  errorTitle: {
    fontSize: moderateScale(20),
    fontWeight: "600",
    color: "#1F2937",
    marginTop: verticalScale(16),
    marginBottom: verticalScale(8),
  },
  errorDescription: {
    fontSize: moderateScale(14),
    color: "#6B7280",
    textAlign: "center",
    marginBottom: verticalScale(24),
  },
  errorActions: {
    flexDirection: "row",
    gap: scale(16),
  },
  retryButton: {
    backgroundColor: "#2F61D5",
    paddingHorizontal: scale(24),
    paddingVertical: verticalScale(12),
    borderRadius: moderateScale(8),
  },
  retryButtonText: {
    color: "#FFFFFF",
    fontSize: moderateScale(14),
    fontWeight: "600",
  },
  cancelButton: {
    backgroundColor: "#F3F4F6",
    paddingHorizontal: scale(24),
    paddingVertical: verticalScale(12),
    borderRadius: moderateScale(8),
  },
  cancelButtonText: {
    color: "#6B7280",
    fontSize: moderateScale(14),
    fontWeight: "600",
  },
});
