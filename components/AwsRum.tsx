"use client";

import { AwsRum, AwsRumConfig } from "aws-rum-web";
import { useEffect } from "react";

// グローバルなWindowオブジェクトにプロパティを拡張するための型定義
declare global {
  interface Window {
    __awsRumInitialized?: boolean;
  }
}

function AwsRumComponent() {
  useEffect(() => {
    // サーバーサイドでは実行せず、重複初期化も防止する
    if (typeof window === "undefined" || window.__awsRumInitialized) {
      return;
    }

    try {
      // AWSコンソールで自動生成された、あなた専用の値
      const APPLICATION_ID: string = '74a698ae-8b81-45c5-860e-eaee0a22666c';
      const APPLICATION_VERSION: string = '1.0.0';
      const APPLICATION_REGION: string = 'ap-northeast-1';

      const config: AwsRumConfig = {
        sessionSampleRate: 1, // すべてのセッションを計測
        endpoint: "https://dataplane.rum.ap-northeast-1.amazonaws.com",
        telemetries: ["performance", "errors", "http"],
        allowCookies: true,
        enableXRay: false,
        signing: true, // 認証付きリクエストによる安全なデータ送信
      };

      new AwsRum(
        APPLICATION_ID,
        APPLICATION_VERSION,
        APPLICATION_REGION,
        config
      );

      // 初期化が完了したことをグローバルフラグで記録
      window.__awsRumInitialized = true;

      console.log("CloudWatch RUM initialized successfully.");

    } catch (error) {
      // RUMの初期化に失敗してもアプリの動作を妨げない
      console.error("Error initializing AWS RUM", error);
    }
  }, []);

  return null;
}

export default AwsRumComponent;
