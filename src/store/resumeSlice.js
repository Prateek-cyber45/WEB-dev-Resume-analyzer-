import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  resumeText: '',
  jobDescription: '',
  fileName: '',
  analysisResult: null,
  isAnalyzing: false,
  error: null,
  history: [], // stored analyses
  activeTab: 'overview',
  darkMode: false,
};

const resumeSlice = createSlice({
  name: 'resume',
  initialState,
  reducers: {
    setResumeText: (state, action) => {
      state.resumeText = action.payload;
    },
    setJobDescription: (state, action) => {
      state.jobDescription = action.payload;
    },
    setFileName: (state, action) => {
      state.fileName = action.payload;
    },
    setAnalysisResult: (state, action) => {
      state.analysisResult = action.payload;
      state.isAnalyzing = false;
      // Add to history (max 5)
      const entry = {
        id: Date.now(),
        fileName: state.fileName,
        result: action.payload,
        date: new Date().toLocaleDateString(),
      };
      state.history = [entry, ...state.history].slice(0, 5);
    },
    setAnalyzing: (state, action) => {
      state.isAnalyzing = action.payload;
      state.error = null;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.isAnalyzing = false;
    },
    setActiveTab: (state, action) => {
      state.activeTab = action.payload;
    },
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
    },
    clearAnalysis: (state) => {
      state.resumeText = '';
      state.jobDescription = '';
      state.fileName = '';
      state.analysisResult = null;
      state.error = null;
    },
    loadFromHistory: (state, action) => {
      const entry = state.history.find(h => h.id === action.payload);
      if (entry) {
        state.analysisResult = entry.result;
        state.fileName = entry.fileName;
      }
    },
  },
});

export const {
  setResumeText, setJobDescription, setFileName, setAnalysisResult,
  setAnalyzing, setError, setActiveTab, toggleDarkMode, clearAnalysis, loadFromHistory
} = resumeSlice.actions;

export default resumeSlice.reducer;
