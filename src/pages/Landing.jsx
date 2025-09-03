import { Button } from '@mui/material';
import React, { useState, useEffect } from 'react';

export const SpeechToTextApp = () => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [recognition, setRecognition] = useState(null);
  const [isApiSupported, setIsApiSupported] = useState(true);

  
  // Initialize and clean up the speech recognition API
  useEffect(() => {
    // Check for browser support
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setIsApiSupported(false);
      return;
    }

    const newRecognition = new SpeechRecognition();
    newRecognition.continuous = true;
    newRecognition.interimResults = true;
    newRecognition.lang = 'en-US';

    newRecognition.onstart = () => {
      console.log('Speech recognition started...');
      setIsListening(true);
    };

    newRecognition.onend = () => {
      console.log('Speech recognition ended...');
      setIsListening(false);
    };

    newRecognition.onresult = (event) => {
      let finalTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        const result = event.results[i];
        if (result.isFinal) {
          finalTranscript += result[0].transcript;
        }
      }
      
      // Update the state with the final results
      if (finalTranscript.trim() !== '') {
        setTranscript(prev => prev + finalTranscript + ' ');
      }

      // Check if the word "Audience" is in the final transcript
      if (finalTranscript.toLowerCase().includes('audience')) {
        console.log("The word 'Audience' was detected! Performing an action...");
        window.location.href = '/audience';
      }
      // Check if the word "Profile" is in the final transcript
      if (finalTranscript.toLowerCase().includes('profile')) {
        console.log("The word 'Profile' was detected! Performing an action...");
        window.location.href = '/profile';
      }
    };

    newRecognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
    };

    setRecognition(newRecognition);

    // Cleanup function
    return () => {
      if (newRecognition) {
        newRecognition.stop();
      }
    };
  }, []);

  const handleStartStop = () => {
    if (isListening) {
      recognition.stop();
    } else {
      setTranscript(''); // Clear previous transcript on new start
      try {
        recognition.start();
      } catch (e) {
        console.error("Error starting speech recognition:", e);
        setIsListening(false);
        // User might need to click the button again or refresh
      }
    }
  };

  if (!isApiSupported) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100 p-4">
        <div className="bg-white p-8 rounded-lg shadow-xl max-w-lg w-full text-center">
          <h1 className="text-2xl font-bold mb-4">Speech-to-Text</h1>
          <p className="text-red-500">
            Your browser does not support the Web Speech API. Please try a modern browser like Chrome or Edge.
          </p>
        </div>
      </div>
    );
  }
  return (
    <div className="flex items-center justify-center h-screen bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-lg shadow-xl max-w-lg w-full">
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Your Voice automator v0.1
        </h1>
        <p className="text-center text-gray-600 mb-4">
          Click the button and start speaking. 
        </p>
        <p className="text-center text-gray-600 mb-4">
          Say 'Audience' to go to the audience site directly
        </p>
        <p className="text-center text-gray-600 mb-4">
          Say 'Profile' to go to the profile site directly
        </p>

        <div className="flex justify-center mb-6">
          <Button variant="contained"
            onClick={handleStartStop}
          >
            {isListening ? (
              <span className="flex items-center">
                <span className="h-2 w-2 rounded-full bg-white mr-2"></span>
                Listening...
              </span>
            ) : (
              'Start Listening'
            )}
          </Button>
        </div>
        <p>Alternative use the Navbar buttons</p>
      </div>
    </div>
  );
};