// おみくじの種類
export type OmikujiType =
  | 'daikichi'
  | 'chukichi'
  | 'kokichi'
  | 'kichi'
  | 'suekichi'
  | 'kyo';

// おみくじアイテム（運勢項目）
export interface OmikujiItem {
  category: string; // 願望、健康、恋愛、仕事、学問、金運など
  content: string; // 内容
}

// おみくじデータ
export interface OmikujiData {
  type: OmikujiType; // おみくじの種類
  items: OmikujiItem[]; // 運勢項目
  poem?: string; // 和歌
  message?: string; // 教訓・メッセージ
}

// 行動指針
export interface Advice {
  career: string[]; // 仕事・キャリア
  relationships: string[]; // 恋愛・人間関係
  health: string[]; // 健康・ライフスタイル
  learning: string[]; // 学び・自己成長
  finance: string[]; // 金運・財務管理
}

// 保存されたおみくじ
export interface SavedOmikuji {
  id: string;
  timestamp: number;
  imageDataUrl: string; // Base64画像
  omikujiData: OmikujiData;
  advice: Advice;
}
