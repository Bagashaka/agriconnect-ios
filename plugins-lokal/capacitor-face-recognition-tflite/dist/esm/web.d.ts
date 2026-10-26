import { WebPlugin } from '@capacitor/core';
import type { FaceRecognitionPlugin } from './definitions';
export declare class FaceRecognitionWeb extends WebPlugin implements FaceRecognitionPlugin {
    extractFaceFeature(_options: {
        imageBase64: string;
    }): Promise<{
        embedding: number[];
    }>;
    compareFaces(options: {
        vector1: number[];
        vector2: number[];
    }): Promise<{
        isMatch: boolean;
        score: number;
        similarityPercentage: number;
    }>;
    checkLiveness(_options: {
        imageBase64: string;
    }): Promise<{
        isLive: boolean;
        score: number;
        confidence: 'HIGH' | 'MEDIUM' | 'LOW';
    }>;
    detectFaces(_options: {
        imageBase64: string;
    }): Promise<{
        count: number;
        faces: Array<{
            x: number;
            y: number;
            width: number;
            height: number;
            headEulerAngleY: number;
            headEulerAngleZ: number;
            leftEyeOpenProbability: number | null;
            rightEyeOpenProbability: number | null;
        }>;
    }>;
}
