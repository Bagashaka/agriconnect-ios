import { registerPlugin } from '@capacitor/core';
const FaceRecognition = registerPlugin('FaceRecognition', {
    web: () => import('./web').then(m => new m.FaceRecognitionWeb()),
});
export * from './definitions';
export { FaceRecognition };
//# sourceMappingURL=index.js.map