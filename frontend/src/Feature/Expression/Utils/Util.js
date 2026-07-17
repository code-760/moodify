// useEmotionDetection.js
import { useState, useEffect, useRef } from 'react';
import { FilesetResolver, FaceLandmarker } from '';

const parseBlendshapes = (categories) => {
  if (!categories) return null;
  const scores = {};
  categories.forEach((shape) => {
    scores[shape.categoryName] = shape.score;
  });
  return scores;
};

const calculateEmotion = (scores) => {
  if (!scores) return '...';
  const jawOpen = scores['jawOpen'] || 0;
  const smileLeft = scores['mouthSmileLeft'] || 0;
  const smileRight = scores['mouthSmileRight'] || 0;
  const frownLeft = scores['mouthFrownLeft'] || 0;
  const frownRight = scores['mouthFrownRight'] || 0;

  const averageSmile = (smileLeft + smileRight) / 2;
  const averageFrown = (frownLeft + frownRight) / 2;

  if (jawOpen > 0.4 && averageSmile < 0.3) return 'surprised';
  if (averageSmile > 0.4) return 'happy';
  if (averageFrown > 0.03) return 'Sad';

  return 'Neutral';
};

export const useEmotionDetection = () => {
  const webcamRef = useRef(null);
  const faceLandmarkerRef = useRef(null);
  const [currentEmotion, setCurrentEmotion] = useState("");
  const [isModelLoading, setIsModelLoading] = useState(true);

  useEffect(() => {
    const initModel = async () => {
      try {
        const vision = await FilesetResolver.forVisionTasks(
          'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm',
        );
        const landmarker = await FaceLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath:
              'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task',
            delegate: 'GPU',
          },
          outputFaceBlendshapes: true,
          runningMode: 'VIDEO',
          numFaces: 1,
        });

        faceLandmarkerRef.current = landmarker;
        setIsModelLoading(false);
      } catch (err) {
        console.error('Model load error:', err);
        setCurrentEmotion('Error loading AI');
      }
    };

    initModel();

    return () => {
      if (faceLandmarkerRef.current) faceLandmarkerRef.current.close();
    };
  }, []);

  // Yeh function sirf EK BAAR check karega click karne par
  const triggerSingleCheck = () => {
    const isReady = webcamRef.current && webcamRef.current.video && webcamRef.current.video.readyState === 4;

    if (isReady && faceLandmarkerRef.current) {
      setCurrentEmotion('Scanning...');
      const video = webcamRef.current.video;

      // Sirf ek current frame ka snapshot detect karega
      const results = faceLandmarkerRef.current.detectForVideo(video, performance.now());

      if (results.faceBlendshapes && results.faceBlendshapes.length > 0) {
        const parsed = parseBlendshapes(results.faceBlendshapes[0].categories);
        setCurrentEmotion(calculateEmotion(parsed));
      } else {
        setCurrentEmotion('No Face Detected (Try Again)');
      }
    } else {
      setCurrentEmotion('Camera not ready');
    }
  };

  return {
    webcamRef,
    currentEmotion,
    isModelLoading,
    triggerSingleCheck, // Ab loop ke bajaye yeh action function return hoga
  };
};
